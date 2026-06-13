// basic api structure 
// {
//   data : {} -> payload 
//   status : -> whether promise is resolved || rejected || pending 
//   verdict : -> output after promise resolved 
// } 
export const
fetchCodeforcesData =

async(handle)=>{ // handle is the codeforces username

 try{

  const response =

  await fetch(`https://codeforces.com/api/user.status?handle=${handle}`);

  const data =
  await response
  .json();

  if(
   data.status // a component of an api to check whether request respomse cycle is served successfully or not
   !== "OK"
  ){

   throw new Error(
    "Failed to fetch"
   );
  }

  return data.result; // payload recieved from the api

 }catch(error){

  throw new Error(
   error.message
  );
 }
};