function Dashboard () {
  return (
    <>
      <strong style={{fontSize:"30px",marginLeft:"10px"}}>DASHBOARD</strong>
      <p style={{marginLeft:"10px"}}>
        Welcome back, {window.localStorage.getItem("Studentname")}!
      </p>
    </>
  )
}

export default Dashboard