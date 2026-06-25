// rrd import
import { useParams } from "react-router-dom"

// custom hooks
import { useFetch } from "../hooks/useFetch"

//react hooks
import { useEffect } from "react"

// components
import { Test } from "../components";





function Quiz() {
  const { title } = useParams();
  const { 
    data: quizzes,
    isPending,
    error,
  } = useFetch(`https://api.jsonbin.io/v3/b/6a32d3ecf5f4af5e290337e1/latest`)



  const quiz = quizzes?.record?.quizzes?.find(
    item => item.title.toLowerCase() === title.toLowerCase()
  );

  useEffect(() => {
    document.title = `Quiz ${title}`;
  }, [title])




  return (
    <section className="quiz-container container">
      {isPending && <h3>Loading...</h3>}
      {error && <h3>{error}</h3>}
      {quizzes && <Test quiz={quiz}/>}
    </section>
  )
}

export default Quiz