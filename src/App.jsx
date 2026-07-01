import { useFormik } from "formik";
function App() {
  
 const formik = useFormik({
  initialValues: {
    name: "",
    email: "",
    age: ""
  },
onSubmit: (values) => {
  console.log(values)
}

 });

  return (
    <div>
      <form onSubmit={formik.handleSubmit} >
     <input 
     type="text"
     name="name"
     value={formik.values.name}
     onChange={formik.handleChange} /> 

     <input 
     name="email"
     value={formik.values.email}
     onChange={formik.handleChange} />

     <input
     name="age"
     value={formik.values.age}
     onChange={formik.handleChange}
     />

     <button type="submit">გაგზავნა</button>

      </form>
   
    </div>
  )
}

export default App
