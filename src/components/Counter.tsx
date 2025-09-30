import {useStore } from '@nanostores/solid'
import { counter } from '../scripts/stores/index.ts'

export const Counter = () => {

    const $counter = useStore(counter)

    console.log("Counter")

    return <>

        <p>Counter</p>

        <button class='btn' onClick={() => {
            counter.set($counter() + 1)
        }}>
            +
        </button>
        <p>{$counter}</p>
        <button class='btn' onClick={() => {
            counter.set($counter() - 1)
        }}>
           - 
        </button>
    </>

}
