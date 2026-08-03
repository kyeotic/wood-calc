import { ThemeToggle } from '../components'

export default function NavBar() {
  return (
    <nav
      class={`
      px-8 flex-none h-12
      flex gap-1 w-full justify-between items-center
      text-white drop-shadow-md
      bg-linear-to-r from-cyan-500 to-blue-500 py-1
    `}
    >
      <div class="flex gap-4 px-4 items-center">
        <img
          class="flex-0 h-7 object-cover"
          src="/apple-touch-icon.png"
          alt="home"
        />
        <span class="flex-0 font-bold text-xl">Wood Calc</span>
      </div>

      <div class="flex gap-4 items-center px-4">
        <ThemeToggle />
      </div>
    </nav>
  )
}
