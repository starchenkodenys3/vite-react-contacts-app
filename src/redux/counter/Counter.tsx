import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { decrement, increment, incrementByAmount } from './counterSlice';
import { counterSelector } from './counterSelectors';

export function Counter() { 
  const dispatch = useAppDispatch();
  //const counterValue = useAppSelector((state) => state.counter.value);
  const counterValue = useAppSelector(counterSelector);

  const handleInc = () => { 
    dispatch(increment());
  }

  const handleDec = () => { 
    dispatch(decrement());
  }

  const handleIncByAmount = (amount: number) => { 
    dispatch(incrementByAmount(amount));
  }

  return (
    <div>
        <p>{counterValue}</p>
        < button type="button" onClick={handleInc}>Increment</button>
        < button type="button" onClick={handleDec}>Decrement</button>
        < button type="button" onClick={()=>handleIncByAmount(5)}>IncAmountBy5</button>
      </div>
  );
}