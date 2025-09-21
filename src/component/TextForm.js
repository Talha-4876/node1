import React, { useState } from "react";


export default function TextForm(props) {

  const handleUpClick = ()=>{
    // console.log("Btn was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to upperCase", "success");
  }

  const handleLoClick = ()=>{
    // console.log("Btn was clicked" + text);
    let newText = text.toLowerCase();
    setText(newText);
     props.showAlert("Converted to lowerCase", "success");
  }
  
   const handleClearClick = ()=>{
    // console.log("Btn was clicked" + text);
    let newText =('');
    setText(newText);
     props.showAlert("Converted to Clear Text", "success");
  }

  const handleCopy=()=>{
    navigator.clipboard.writeText(text);
     props.showAlert("Copy to Clipboared ", "success");
  }

  const handleExtraSpace=()=>{
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "))
     props.showAlert("Converted to Handle Extra Space", "success");
  }
    
 
 const handleOnChange = (event)=>{
  //  console.log("On Change");
    setText(event.target.value);
  }


const [text,setText]=useState(" ");
  
  return (
    <>
 <div className="container" style =  {{color:props.mode==='dark'?'white':'#1d3557'}}>
    <h1 className="mb-2">{props.heading}</h1>
<div className="mb-3">
  <textarea className="form-control" value={text} onChange={handleOnChange} style={{background:props.mode==='dark'?'#1b4965':'white',color:props.mode==='dark'?'white':'#1d3557'}} id="myBox" rows="7"></textarea>
</div>

<button disabled={text.length===0} className="btn btn-warning" onClick={handleUpClick}>
  Convert to upper case
</button>

<button disabled = {text.length===0}  className="btn btn-warning mx-2 my-2" onClick={handleLoClick}>
  Convert to Lower case
</button>
<button disabled = {text.length===0} className="btn btn-warning mx-2 my-2" onClick={handleClearClick}>
  Clear Text
</button>
<button disabled = {text.length===0}  className="btn btn-warning mx-2 my-2" onClick={handleCopy}>
  Copy Text
</button>

<button disabled = {text.length===0}  className="btn btn-warning mx-2 my-2" onClick={handleExtraSpace}>
Remove Extra Space
</button>
</div>


<div className="container my-3"  style={{color:props.mode==='dark'?'white':'#1d3557'}}>
  <h2>Your text summary:</h2>
 <p>{text.split(" ").filter((element)=>{return element.length!==0}).length}words and {text.length} characters</p>

  <p>{0.008 * text.split(" ").filter((element)=>{return element.length!==0}).length} <b> Minutes Read</b></p>




<h2>Preview:</h2>

<p> <strong>{text.length>0?text:"Nothing to preview here!"}</strong></p>

</div>
</>
  )
}
