import { CardProps } from "../../types/ui";
import "./card.css";

const Card = ({ title, type, imageUrl, footer, children }: CardProps) => {
  return (
    <div className={`card card-${type}`}>
      <div className="card-img-container">
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="card-img" />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#475569' }}>
            <span>Sin vista previa</span>
          </div>
        )}
      </div>
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <div className="card-content">{children}</div>
      </div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};

export default Card;