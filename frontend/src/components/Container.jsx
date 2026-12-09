// Page-width wrapper: 1120px max content width with 20/32/48px side gutters.
function Container({ as: Tag = 'div', className = '', children }) {
  return (
    <Tag className={`mx-auto w-full max-w-[1120px] px-5 md:px-8 lg:px-12 ${className}`}>
      {children}
    </Tag>
  )
}

export default Container
