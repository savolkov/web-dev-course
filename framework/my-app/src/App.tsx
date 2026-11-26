import { useEffect, useState } from "react"

import { Text } from './components/Text/Text'


export const App = () => {
  const [state, setState] = useState<number>(123)

  const [str, setStr] = useState<string>("")


  useEffect(() => {
    console.log('on render')

    return () => {
      console.log('on unmount')
    }
  }, [])


  const handleClick = () => {
    setState((prevState) => ++prevState);
  }

  return (
  <>
  {str}
    <h1>123</h1>
    <h2>435</h2>
    <button onClick={handleClick}>Button</button>

    <Text text={String(state)} onClick={setStr} />
  </>
  )
}
