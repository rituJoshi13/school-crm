'use client';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/lib/store';
import { increment, decrement } from '@/lib/features/counter/counterSlice';

export default function Home() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700 text-center">
        <h1 className="text-4xl font-bold mb-6 text-blue-400">Next + RTK + Tailwind</h1>

        <div className="flex items-center gap-6 justify-center">
          <button
            onClick={() => dispatch(decrement())}
            className="px-6 py-2 bg-red-600 hover:bg-red-500 rounded-lg transition-colors font-bold"
          >
            -
          </button>

          <span className="text-5xl font-mono w-20">{count}</span>

          <button
            onClick={() => dispatch(increment())}
            className="px-6 py-2 bg-green-600 hover:bg-green-500 rounded-lg transition-colors font-bold"
          >
            +
          </button>
        </div>
      </div>
    </main>
  );
}