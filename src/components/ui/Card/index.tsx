import type { ReactNode } from 'react'
import { cn } from '../../../utils'

interface CardProps {
  title?: string
  description?: string
  children?: ReactNode
  className?: string
  onClick?: () => void
}

const Card = ({ title, description, children, className, onClick }: CardProps) => {
  return (
    <div className={cn('card', className)} onClick={onClick}>
      {title && <h3 className="card__title">{title}</h3>}
      {description && <p className="card__description">{description}</p>}
      {children}
    </div>
  )
}

export default Card
