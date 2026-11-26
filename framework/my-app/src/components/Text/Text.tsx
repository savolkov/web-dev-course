type TextProps ={
    text: string
    onClick: (str: string) => void
}

export const Text: React.FC<TextProps> = ({ text, onClick }) => {
    const handleClick = () => {
        onClick(String(Math.random()));
    }

    return <>
        <b>{text}</b>
        <button onClick={handleClick}>Change Parent</button>
    </>
}