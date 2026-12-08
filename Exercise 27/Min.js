function fetchUserData(){

    return new Promise ((resolve, reject) => {

        setTimeout(() => {

            const success = true;
        if (success) {
            resolve({ id : 1, name: "john smith"})
        }else{
            reject("failed to fetch user data")
            
        } 
        },3000);
        
    })
}
 fetchUserData()
 .then((data)  => console.log("user data", data));