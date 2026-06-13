import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="page page--not-found">
      <h1>404</h1>
      <p>页面不存在</p>
      <Link to="/">返回首页</Link>
    </div>
  )
}

export default NotFound
