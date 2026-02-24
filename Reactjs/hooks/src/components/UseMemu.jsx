import { useMemo, useState } from 'react'
import React from 'react'

function UseMemu() {

    const [count, setCount] = useState(0)
    const [number, setNumber] = useState(0)

    // const havyCalculation = (num) => {
    //   console.log("sfdsf");

    //   let sum = 0;
    //   for (let i = 1; i <= 100; i++) {
    //     sum += i;
    //   }
    //   return num * num;
    // }
    // const res = havyCalculation(number)

    const res = useMemo(() => {
        console.log("sfdsf")
        let sum = 0;
        for (let i = 1; i <= 100; i++) {
            sum += i;
        }
        return number * number;
    }, [number])

    return (
        <>
            <>
                <input type="text" onChange={(e) => setNumber(e.target.value)} />{res} <br /> <br />
                <button onClick={() => setCount(count + 1)} > increament</button>{count}
            </>
        </>
    )
}

export default UseMemu
