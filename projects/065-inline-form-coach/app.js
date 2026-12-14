// Associate an error message with a field and avoid submitting invalid data.
// Client checks improve usability but cannot replace server validation.
document.querySelector('#form').addEventListener('submit',event=>{
 event.preventDefault();
 const field=document.querySelector('#name'),valid=field.value.trim().length>=2;
 field.setAttribute('aria-invalid',String(!valid));
 document.querySelector('#error').textContent=valid?'Name accepted':'Use at least two characters';
 if(!valid)field.focus();
});
