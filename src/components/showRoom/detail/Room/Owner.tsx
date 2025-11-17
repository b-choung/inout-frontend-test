import defaultProfile from "../../../../assets/img/profile_default.webp";

interface IProps {
  name: string;
  profile: string;
}

export default function Owner({ name, profile }: IProps) {
  return (
    <section className="mb-[45px] px-5">
      <div className="flex items-center gap-2.5 pl-3.5 pr-[18px] py-[13px] bg-[#F3F4F5] rounded-[14px]">
        <div className="w-[34px] h-[34px] rounded-full overflow-hidden border border-[#E6E7EA]">
          <img src={profile === "0" ? defaultProfile : profile} alt="name" />
        </div>
        <div className="leading-[120%]">
          <p className="text-[#6D727B] text-[11px] font-medium">방주인.</p>
          <p className="font-noto text-[13px] font-medium">{name}</p>
        </div>
      </div>
    </section>
  );
}
