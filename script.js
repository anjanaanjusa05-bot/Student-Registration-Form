function validateForm()
{
  var name=document.myform.name.value;
  var department=document.myform.department.value;
  var semester=document.myform.semester.value;
  var sgpa = document.myform.sgpa.value;
  if(name.trim()=="")
  {
    alert("please enter your name");
    return false;
  }
  if(department=="")
  {
    alert("please enter your department");
    return false;
  }
  if(semester=="")
  {
    alert("please enter your semester");
    return false;
  }
  if(sgpa == "" || sgpa < 0 || sgpa > 10)
  {
    alert("Please enter a valid SGPA between 0 and 10");
    return false;
  }
    alert("Registration successfull");
    return true;
  }
