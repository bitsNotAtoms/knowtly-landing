begin;

select plan(12);

select ok(not has_table_privilege('anon', 'public.marketing_leads', 'select, insert, update, delete'), 'anon cannot access marketing leads');
select ok(not has_table_privilege('authenticated', 'public.marketing_leads', 'select, insert, update, delete'), 'authenticated cannot access marketing leads');
select ok(not has_table_privilege('anon', 'public.marketing_rate_limits', 'select, insert, update, delete'), 'anon cannot access rate limits');
select ok(not has_table_privilege('authenticated', 'public.marketing_rate_limits', 'select, insert, update, delete'), 'authenticated cannot access rate limits');
select ok(not has_function_privilege('anon', 'public.check_marketing_rate_limit(text)', 'execute'), 'anon cannot call rate limit function');
select ok(not has_function_privilege('authenticated', 'public.check_marketing_rate_limit(text)', 'execute'), 'authenticated cannot call rate limit function');

set local role anon;
select throws_ok($$select * from public.marketing_leads$$, '42501', null, 'anon cannot select leads');
select throws_ok($$insert into public.marketing_leads (type, email, business_name) values ('waitlist', 'anon@example.test', 'Anon')$$, '42501', null, 'anon cannot insert leads');
select throws_ok($$select * from public.marketing_rate_limits$$, '42501', null, 'anon cannot select rate limits');
select throws_ok($$select public.check_marketing_rate_limit('anon')$$, '42501', null, 'anon cannot consume rate limits');
reset role;

set local role authenticated;
select throws_ok($$select * from public.marketing_leads$$, '42501', null, 'authenticated cannot select leads');
select throws_ok($$insert into public.marketing_leads (type, email, business_name) values ('waitlist', 'authenticated@example.test', 'Authenticated')$$, '42501', null, 'authenticated cannot insert leads');
reset role;

select * from finish();
rollback;
