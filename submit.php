<?php
   include "db.php";
   if (isset($_POST['name']))
   {
     $name=$_POST['name'];
     $department=$_POST['department'];
     $semester=$_POST['semester'];
     $sgpa=$_POST['sgpa'];
     $message=$_POST['message'];
     $sql="insert into students(name,department,semester,sgpa,message) values('$name','$department','$semester','$sgpa','$message')";
     if(mysqli_query($conn,$sql))
     {
       echo "Registration successfull";
     }
     else
     {
       echo "Registration failed";
     }
   }
mysqli_close($conn);
?>
