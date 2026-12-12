const test=require('node:test');const assert=require('node:assert');const bcrypt=require('bcryptjs');
test('password hashing round-trip',async()=>{const h=await bcrypt.hash('secret123',10);assert.ok(await bcrypt.compare('secret123',h));assert.ok(!(await bcrypt.compare('wrong',h)));});
