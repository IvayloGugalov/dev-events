import { Link } from '@tanstack/react-router'

const Header = () => {
  return (
    <header className='glass sticky top-0 z-50'>
      <nav className='flex flex-row justify-between mx-auto container sm:px-10 px-5 py-4'>
        <Link to='/' className='flex flex-row items-center gap-2'>
          <img src='/icons/logo.png' alt='logo' width={24} height={24} />

          <p className='text-xl font-bold italic max-sm:hidden'>DevEvent</p>
        </Link>

        <ul className='flex flex-row items-center gap-6'>
          <Link to='/'>Home</Link>
          <Link to='/events'>Events</Link>
          <Link to='/analytics'>Analytics</Link>
          <Link to='/create-event'>Create Event</Link>
          <Link to='/about'>About</Link>
        </ul>
      </nav>
    </header>
  )
}

export default Header
