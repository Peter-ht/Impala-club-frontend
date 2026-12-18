const variants = {
  primary: "bg-lime-300 text-black",
  dark: "bg-black text-white",
  line: "border-[1.5px] border-black bg-white text-black",
};
const sizes = { md: "px-5 text-[15px]", sm: "px-3.5 text-sm" };

export default function Button({ variant = "primary", size = "md", className = "", ...props }) {
  return (
    <button
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full font-semibold transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}