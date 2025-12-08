import { Link } from '@tanstack/react-router'
import { Button } from './ui/button'

const ExploreBtn = () => {
  return (
    <Button
      type='button'
      className='mt-7 mx-auto border-dark-200 bg-dark-100 flex w-fit cursor-pointer  rounded-full border px-8 py-3.5 max-sm:w-full text-center'
      onClick={() => console.log('CLICK')}
    >
      <Link to='#events' className='flex-center gap-2 text-center w-full'>
        Explore Events
        <img src='/icons/arrow-down.svg' alt='arrow-down' width={24} height={24} />
      </Link>
    </Button>
  )
}

export default ExploreBtn
