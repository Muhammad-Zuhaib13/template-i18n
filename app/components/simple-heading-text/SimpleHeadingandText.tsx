import ScreenContainer from "../screencontainer/ScreenContainer";
type Data = {
  title: string;
  para: string;
  titleAlign?: string;
};

type SimpleTextImgProps = {
  data: Data;
  lineClip?: number;
};
const SimpleHeadingandText: React.FC<
  SimpleTextImgProps
> = ({ data, lineClip }) => {
  const titleAlignment = data.titleAlign || "start";

  return (
    <ScreenContainer>
      <div className="flex flex-col gap-[24px]">
        <div className="">
          <h2
            className={`font-DINABold text-[36px] font-bold leading-[43.2px] text-[#9F8555] text-${titleAlignment}`}
          >
            {data?.title}
          </h2>
        </div>
        {data?.para && (
          <div>
            <p
              className={`font-DINMedium text-[18px] font-medium leading-[27px] text-[#202020] line-clamp-[${lineClip}]`}
            >
              {data?.para}
            </p>
          </div>
        )}
      </div>
    </ScreenContainer>
  );
};

export default SimpleHeadingandText;
