import app from "./app";
import { initDB } from "./db";
const port = process.env.PORT || 5000;

const main =async ()=>{
  try{
    await initDB();

    app.listen(port, ()=>{
      console.log(`Server is running on port ${port}`);
    });
    
  }catch(error){
    console.log("failed to start server:", error)
  }
}
main();