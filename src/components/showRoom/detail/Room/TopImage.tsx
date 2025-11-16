interface IProps {
  thumb: string;
  title: string;
}

export default function TopImage({ thumb, title }: IProps) {
  return (
    <section className="flex justify-center items-center mb-3 h-[486px] overflow-hidden">
      <img src={thumb} alt={title} />
    </section>
  );
}
