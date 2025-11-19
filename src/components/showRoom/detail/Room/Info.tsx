interface IProps {
  categories: string[];
  title: string;
  desc: string;
}

export default function Info({ categories, title, desc }: IProps) {
  return (
    <section className="mb-9 text-center px-[51.5px]">
      <ul className="flex justify-center gap-2 mb-[18px]">
        {categories.map((category) => (
          <li
            className="px-1.5 py-1 bg-[#F3F4F5] text-[#8D949F] text-[12px] rounded-md"
            key={category}
          >
            #{category}
          </li>
        ))}
      </ul>
      <p className="mb-3 text-[20px] font-bold leading-[135%]">{title}</p>
      <p className="text-[#8D949F] leading-[160%]">{desc}</p>
    </section>
  );
}
