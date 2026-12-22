
const Header = (props) => {
  return <h1>{props.course}</h1>
}

const Content = () => {
  return (
    <div>
      <p>Fundamentals of React 10</p>
      <p>Using props to pass data 7</p>
      <p>State of a component 14</p>
    </div>
  )
}

const App = () => {
  const course = 'Half Stack application development'

  return (
    <>
      <Header course={course} />
      <Content />
    </>
  )
}

export default App
