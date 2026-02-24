import React from 'react'

const Child = React.memo(({ increment }) => {
    console.log("call back..");
    return (
        <>
            <button onClick={increment} > child</button>
        </>
    )
})

export default Child

