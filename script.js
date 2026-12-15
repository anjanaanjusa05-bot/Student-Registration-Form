function validateForm()
{
  var name=document.myform.name.value;
  var department=document.myform.department.value;
  var semester=document.myform.semester.value;
  var message=document.myform.message.value;
  if(name=="")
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
  if(message=="")
  {
    alert("please write your class review");
    return false;
  }
    alert("Registration successfull");
    return true;
  }