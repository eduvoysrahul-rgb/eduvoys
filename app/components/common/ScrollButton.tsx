"use client";

type Props = {
  targetId: string;
  className?: string;
  children: React.ReactNode;
};

const ScrollButton = ({ targetId, className, children }: Props) => {
  const handleClick = () => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  );
};

export default ScrollButton;
