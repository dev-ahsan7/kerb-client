// Login and Register fill the whole screen, without the navbar and footer
export default function AuthLayout({ children }: LayoutProps<'/'>) {
  return <main className="flex-1">{children}</main>;
}
