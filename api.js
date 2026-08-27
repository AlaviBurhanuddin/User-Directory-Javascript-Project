export default async  function fetchUsers(){
    try{
    let result = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!result.ok) {
    throw new Error(`HTTP error! Status: ${result.status}`);
}
    let data =  await result.json();
    return data;
    } catch(error){
        console.log('Something went wrong');
        return[];
    }
}