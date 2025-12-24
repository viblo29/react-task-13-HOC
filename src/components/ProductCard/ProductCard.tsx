interface ProductCardProps {
  title: string;
  text: number;
}

const ProductCard = ({ title, text }: ProductCardProps) => {
  return (
    <>
      <div>
        <h2 className="text-lg font-bold">{title}</h2>
        <p>{text}</p>
      </div>
    </>
  );
};

export default ProductCard;