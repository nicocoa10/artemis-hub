import Logo from './assets/logo.png'
import {MagnifyingGlassIcon,BellIcon,ChatBubbleOvalLeftEllipsisIcon,PlusIcon,ChevronDownIcon,UserIcon,ArrowLongLeftIcon} from '@heroicons/react/24/solid'
import Avatar from './assets/avatar.png'
import Button from './Button';
import { useState,useEffect,useRef } from 'react';
function Header(){
const [userDropdownVisibilityClass, setUserDropdownVisibilityClass] = useState('hidden')
function useUserDropdown(ref){
  useEffect(() => {

    function handleClickOutside(event){
      if (ref.current && !ref.current.contains(event.target)){
        setUserDropdownVisibilityClass('hidden')
      }
    }

    document.addEventListener( "mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  },[ref])

}
const userDropdownRef = useRef(null)
useUserDropdown(userDropdownRef)
function toggleUserDropDown(){
  if (userDropdownVisibilityClass === 'hidden'){
    setUserDropdownVisibilityClass('block');
  }else {
    setUserDropdownVisibilityClass('hidden');
  }
}    
return(
      <header className='w-full bg-reddit-dark p-2'>
        <div className='mx-4 flex relative'>
          <img src={Logo} alt="Artemis logo" className="w-10 h-10 mr-4" />
              <form action="" className='bg-reddit-dark-brighter p-1 px-3 flex rounded-md border border-reddit-border mx-4 flex-grow'>
          <MagnifyingGlassIcon className="text-gray-300 h-6 w-5 mt-1" />
          <input type="text" className='bg-reddit-dark-brighter text-sm p-1 pl-2 pr-0 focus:outline-none text-white block placeholder:text-white' placeholder='Search'/>
        </form>
        {/* <button className='px-2 py-1'>
                  <BellIcon className='text-gray-400 w-6 h-6 mx-2' />
        </button>
        <button className='px-2 py-1'>
                  <ChatBubbleOvalLeftEllipsisIcon className='text-gray-400 w-6 h-6 mx-2' />
        </button>
        <button className='px-2 py-1'>
                  <PlusIcon className='text-gray-400 w-6 h-6 mx-2' />
        </button> */}

        <div className='mx-2 hidden sm:block'>
          <Button outline className="mr-1">Log In</Button> 
          <Button className="">Sign Up</Button>
        </div>
        

        <button className='rounded-md flex ml-4 border border-gray-800' onClick={() => toggleUserDropDown()} ref={userDropdownRef}>
          <UserIcon className='w-6 h-6 text-gray-400 m-1 mt-2'/>

          {/* <div className='w-8 h-8 bg-gray-600 rounded-md'> */}
              {/* <img src={Avatar} alt=""  style={{filter:'invert(100%)'}} className='block'/>   */}
          {/* </div> */}
          
          <ChevronDownIcon className='text-gray-500 w-6 h-6 m-1 mt-2'/>
        </button>
        <div className={'absolute right-0 top-8 bg-reddit-dark border border-gray-800 z-10 rounded-md text-reddit-text overflow-hidden ' + userDropdownVisibilityClass}>
          <button className='block flex w-50 py-2 px-3 hover:bg-gray-300 hover:text-black text-sm'>
            <ArrowLongLeftIcon className='w-5 h-5 mr-2' />
            Log In / Sign Up
          </button>

        </div>
        </div>
      </header>
    );

}

export default Header;