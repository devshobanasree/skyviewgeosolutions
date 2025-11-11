'use client';

import { navLinks, servicesLinks } from '@/constants';
import { classNames } from '@/utils/helpers';
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from '@headlessui/react';
import Image from 'next/image';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import {
  HiArrowPath,
  HiArrowUpRight,
  HiBars3,
  HiBell,
  HiChevronDown,
  HiXMark,
} from 'react-icons/hi2';

export default function Navbar() {
  const [isShowing, setIsShowing] = useState(true);
  const pathname = usePathname();

  return (
    <header className={'sticky top-0 z-50 shadow-md'}>
      <Disclosure as='nav' className='bg-white py-4'>
        {({ open }) => (
          <>
            <div className='mx-auto max-w-7xl px-2 sm:px-6 lg:px-8'>
              <div className='relative flex h-16 items-center justify-between'>
                <div className='absolute inset-y-0 right-0 flex items-center lg:hidden'>
                  {/* Mobile menu button*/}
                  <HamburgerButton isOpen={open} />
                </div>

                <div className='flex flex-1 items-center justify-center lg:justify-between'>
                  <div className='flex flex-shrink-0 items-center'>
                    <div>
                      <Link href={'/'}>
                        <div className={''}>
                          <Image
                            src={'/logo-1.jpg'}
                            alt='nav-logo'
                            width={300}
                            height={50}
                            priority={true}
                            className='object-scale-down h-16 w-auto'
                          />
                        </div>
                        {/* <Image
                        src={'/logo.svg'}
                        alt='nav-logo'
                        width={300}
                        height={100}
                        priority
                        className='object-contain h-28 w-auto'
                      /> */}
                      </Link>
                    </div>
                  </div>

                  {/* MENU LINKS */}
                  <div className='hidden lg:ml-6 lg:block'>
                    {/* <div className={'flex gap-x-4'}>
                      <span className='text-stone-800 text-sm font-medium'>
                        <Link href={`tel:+91 903 662 9571`}>
                          +91 90366 29571
                        </Link>
                      </span>
                      <span className='text-stone-800 text-sm font-medium'>
                        <Link href={`mailto:skyviewgeosolutions@gmail.com`}>
                          skyviewgeosolutions@gmail.com
                        </Link>
                      </span>
                      <span className='text-stone-800 text-sm font-medium'>
                        Mon - Sat 9:30 - 19:30
                      </span>
                    </div> */}
                    <div className='flex space-x-4'>
                      {navLinks.slice(0, 2).map((item) => {
                        let isCurrent = item.href === pathname;

                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            className={classNames(
                              isCurrent
                                ? 'bg-secondary-800 text-white'
                                : 'text-stone-800 hover:bg-secondary-800 hover:text-white',
                              'rounded-md px-3 py-2 text-base font-medium'
                            )}
                            aria-current={item.current ? 'page' : undefined}>
                            {item.name}
                          </Link>
                        );
                      })}
                      <ServicesMenu />
                      {navLinks.slice(2).map((item) => {
                        let isCurrent = item.href === pathname;

                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            className={classNames(
                              isCurrent
                                ? 'bg-secondary-800 text-white'
                                : 'text-stone-800 hover:bg-secondary-800 hover:text-white',
                              'rounded-md px-3 py-2 text-base font-medium'
                            )}
                            aria-current={item.current ? 'page' : undefined}>
                            {item.name}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className={'hidden lg:block'}>
                    <div className={'grid gap-y-1'}>
                      <span className='text-stone-800 text-sm font-medium'>
                        <Link href={`tel:+91 903 662 9571`}>
                          📞 +91 90366 29571
                        </Link>
                      </span>
                      <span className='text-stone-800 text-sm font-medium'>
                        <Link href={`tel:+91 789 246 9492`}>
                          ☎️ +91 78924 69492
                        </Link>
                      </span>
                      <span className='text-stone-800 text-sm font-medium'>
                        <Link href={`mailto:skyviewgeosolutions@gmail.com`}>
                          📨 skyviewgeosolutions@gmail.com
                        </Link>
                      </span>
                    </div>
                  </div>
                </div>

                {/* <div className='absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0'>
                  <HiMagnifyingGlass className='h-6 w-6 text-white' />
                </div> */}
              </div>
            </div>

            <DisclosurePanel className='lg:hidden'>
              <div className='space-y-1 px-2 pb-3 pt-2 grid'>
                {navLinks.slice(0, 2).map((item) => {
                  let isCurrent = item.href === pathname;

                  return (
                    <DisclosureButton
                      key={item.name}
                      as='a'
                      href={item.href}
                      className={classNames(
                        isCurrent
                          ? 'bg-secondary-800 text-white'
                          : 'text-stone-800 hover:bg-secondary-800 hover:text-white',
                        'rounded-md px-3 py-2 text-sm font-medium'
                      )}
                      aria-current={item.current ? 'page' : undefined}>
                      {item.name}
                    </DisclosureButton>
                  );
                })}
                <ServicesMenu />
                {navLinks.slice(2).map((item) => {
                  let isCurrent = item.href === pathname;

                  return (
                    <DisclosureButton
                      key={item.name}
                      as='a'
                      href={item.href}
                      className={classNames(
                        isCurrent
                          ? 'bg-secondary-800 text-white'
                          : 'text-stone-800 hover:bg-secondary-800 hover:text-white',
                        'rounded-md px-3 py-2 text-sm font-medium'
                      )}
                      aria-current={item.current ? 'page' : undefined}>
                      {item.name}
                    </DisclosureButton>
                  );
                })}
              </div>
            </DisclosurePanel>
          </>
        )}
      </Disclosure>
    </header>
  );
}

function Dialog({ isShowing, setIsShowing }: DialogProps) {
  // const [isShowing, setIsShowing] = useState(true);

  return (
    <div className='mt-8 flex flex-col items-center'>
      <div className='fixed inset-0 z-10 w-screen overflow-y-auto'>
        <div className='size-[6.25rem]'>
          <Transition
            show={isShowing}
            enter='transition duration-[400ms]'
            enterFrom='rotate-[-120deg] scale-50 opacity-0'
            enterTo='rotate-0 scale-100 opacity-100'
            leave='transition duration-200 ease-in-out'
            leaveFrom='rotate-0 scale-100 opacity-100'
            leaveTo='scale-95 opacity-0'>
            <div className='size-full rounded-xl bg-white shadow-lg' />
          </Transition>
        </div>
      </div>

      <button
        onClick={() => {
          setIsShowing(false);
          setTimeout(() => setIsShowing(true), 500);
        }}
        className='mt-10 flex items-center gap-2 rounded-full bg-white/10 py-1 px-3 text-sm/6 font-semibold text-white transition data-[hover]:scale-105 data-[hover]:bg-white/15'>
        <HiArrowPath className='size-4 fill-white/50' />
        {/* <ArrowPathIcon className='size-4 fill-white/50' /> */}
        <span>Click to transition</span>
      </button>
    </div>
  );
}

function ServicesMenu() {
  return (
    <Menu>
      <MenuButton className='inline-flex items-center gap-2 rounded-md bg-white py-1.5 px-3 text-base/6 font-semibold text-stone-800 hover:text-white focus:outline-none data-[hover]:bg-secondary-800 data-[focus]:outline-1 group'>
        Services
        <HiChevronDown className='size-4 fill-secondary-700/60 stroke-1 group-hover:fill-white' />
      </MenuButton>
      <Transition
        enter='transition ease-out duration-75'
        enterFrom='opacity-0 scale-95'
        enterTo='opacity-100 scale-100'
        leave='transition ease-in duration-100'
        leaveFrom='opacity-100 scale-100'
        leaveTo='opacity-0 scale-95'>
        <MenuItems
          anchor='bottom start'
          className='w-fit origin-top-right rounded-xl border border-white/5 bg-white p-1 text-sm/6 text-secondary-800 [--anchor-gap:var(--spacing-1)] focus:outline-none z-[60] data-[focus]:top-[430px]'>
          {servicesLinks.map((link) => (
            <MenuItem key={link.id}>
              <Link
                href={link.href}
                className='group flex w-full items-center gap-2 rounded-lg py-1.5 px-3 data-[focus]:bg-primary-500/10'>
                <span>{link.name}</span>
                <span className='ml-auto font-sans text-xs text-secondary-600/50 group-data-[focus]:inline'>
                  <HiArrowUpRight className='size-4 fill-secondary-500/30' />
                </span>
              </Link>
            </MenuItem>
          ))}
        </MenuItems>
      </Transition>
    </Menu>
  );
}

function HamburgerButton({ isOpen }: { isOpen: boolean }) {
  return (
    <DisclosureButton className='relative inline-flex items-center justify-center rounded-md p-2 text-secondary-100 bg-secondary-800 hover:bg-secondary-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white'>
      <span className='absolute -inset-0.5' />
      <span className='sr-only'>Open main menu</span>
      {isOpen ? (
        <HiXMark className='block h-6 w-6' aria-hidden='true' />
      ) : (
        <HiBars3 className='block h-6 w-6' aria-hidden='true' />
      )}
    </DisclosureButton>
  );
}

function RightSideProfileMenu() {
  return (
    <div className='absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0'>
      <NotificationIcon />

      {/* Profile dropdown */}
      <ProfileDropdown />
    </div>
  );
}

function NotificationIcon() {
  return (
    <button
      type='button'
      className='relative rounded-full bg-gray-800 p-1 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800'>
      <span className='absolute -inset-1.5' />
      <span className='sr-only'>View notifications</span>
      <HiBell className='h-6 w-6' aria-hidden='true' />
    </button>
  );
}

function ProfileDropdown() {
  return (
    <Menu as='div' className='relative ml-3'>
      <div>
        <MenuButton className='relative flex rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800'>
          <span className='absolute -inset-1.5' />
          <span className='sr-only'>Open user menu</span>
          <Image
            className='h-8 w-8 rounded-full'
            src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
            alt=''
            width={256}
            height={256}
            priority
          />
        </MenuButton>
      </div>
      <Transition
        enter='transition ease-out duration-100'
        enterFrom='transform opacity-0 scale-95'
        enterTo='transform opacity-100 scale-100'
        leave='transition ease-in duration-75'
        leaveFrom='transform opacity-100 scale-100'
        leaveTo='transform opacity-0 scale-95'>
        <MenuItems className='absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none'>
          <MenuItem>
            {({ focus }) => (
              <Link
                href='#'
                className={classNames(
                  focus ? 'bg-gray-100' : '',
                  'block px-4 py-2 text-sm text-gray-700'
                )}>
                Your Profile
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                href='#'
                className={classNames(
                  focus ? 'bg-gray-100' : '',
                  'block px-4 py-2 text-sm text-gray-700'
                )}>
                Settings
              </Link>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus }) => (
              <Link
                href='#'
                className={classNames(
                  focus ? 'bg-gray-100' : '',
                  'block px-4 py-2 text-sm text-gray-700'
                )}>
                Sign out
              </Link>
            )}
          </MenuItem>
        </MenuItems>
      </Transition>
    </Menu>
  );
}
