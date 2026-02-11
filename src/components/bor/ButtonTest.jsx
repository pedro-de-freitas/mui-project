import { styled } from "@mui/material"

const Teste = styled('button')`
    background-color: red;
`


function ButtonTeste ({onClick, children}) {
    return(
        <Teste onClick={onClick}>{children}</Teste>
    )
}

export default ButtonTeste