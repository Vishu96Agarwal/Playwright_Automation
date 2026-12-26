const {test,expect} = require('@playwright/test');
 
 var user_id;
test('Get Users',async({request})=>{
   const response = await request.get( "https://reqres.in/api/users?page=2");
    console.log(await response.json());
    await expect (response.status()).toBe(200);
})


test('Create Users',async({request})=>{
    const response = await request.post('https://reqres.in/api/users', {
        data: {
            "name":"Pavan",
            "job": "Trainer"
        },
        headers: {
            "Accept":"application/json"
        }
    });
    console.log(await response.json());
    await expect(response.status()).toBe(201);
    var res = await response.json();
    user_id=res.id; 
})


test('Update Users',async({request})=>{
   const response = await request.put('https://reqres.in/api/users/'+user_id,{
         data: {
            "name":"Pavan",
            "job": "Engineer"
        },
        headers: {
            "Accept":"application/json"
        }
    });
    console.log(await response.json());
    await expect(response.status()).toBe(200);
})


test('Delete Users',async({request})=>{
   const response=  await request.delete('https://reqres.in/api/users/'+user_id);
    //  console.log(await response.json());
    await expect (response.status()).toBe(204);
    
})