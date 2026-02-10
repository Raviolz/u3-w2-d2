import CommentList from "./CommentList"
import AddComment from "./AddComment"
import Loading from "./Loading"
import Error from "./Error"
import { useState, useEffect } from "react" // Aggiungo useState e useEffect

const CommentArea = (props) => {
  // state = {
  //   comments: [],
  //   isLoading: false,
  //   isError: false,
  // }

  const [comments, setComments] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isError, setIsError] = useState(false)

  // componentDidMount = async () => {
  //   try {
  //     let response = await fetch(
  //       'https://striveschool-api.herokuapp.com/api/comments/' +
  //         this.props.asin,
  //       {
  //         headers: {
  //           Authorization:
  //             'Bearer inserisci-qui-il-tuo-token',
  //         },
  //       }
  //     )
  //     console.log(response)
  //     if (response.ok) {
  //       let comments = await response.json()
  //       this.setState({ comments: comments, isLoading: false, isError: false })
  //     } else {
  //       console.log('error')
  //       this.setState({ isLoading: false, isError: true })
  //     }
  //   } catch (error) {
  //     console.log(error)
  //     this.setState({ isLoading: false, isError: true })
  //   }
  // }

  //   useEffect(() => {
  //   console.log('SONO COME COMPONENTDIDUPDATE E ASCOLTO BOOKS')
  // }, [props.books])

  const getComments = async () => {
    if (!props.asin) return
    try {
      let response = await fetch("https://striveschool-api.herokuapp.com/api/comments/" + props.asin, {
        headers: {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTczNDk0OTg1ZTNiMTAwMTViNWVlMTAiLCJpYXQiOjE3NzA2NDQwNjMsImV4cCI6MTc3MTg1MzY2M30.eeNdxBhsF17z-ajv8RBTKx7YEcplOuAjWaOcre6sAvk",
        },
      })
      console.log(response)
      if (response.ok) {
        let comments = await response.json()

        ;(setComments(comments), setIsLoading(false))
        setIsError(false)
      } else {
        setIsLoading(false)
        setIsError(true)
      }
    } catch (err) {
      console.log(err, "errore")
      setIsLoading(false)
      setIsError(true)
    }
  }

  useEffect(() => {
    getComments()
  }, [props.asin])

  return (
    <div className="text-center">
      {isLoading && <Loading />}
      {isError && <Error />}
      <AddComment asin={props.asin} />
      <CommentList commentsToShow={comments} />
    </div>
  )
}

export default CommentArea
