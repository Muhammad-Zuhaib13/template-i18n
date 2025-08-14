import Link from "next/link";
import ScreenContainer from "../screencontainer/ScreenContainer";
const oiaLogo = "/assets/icons/oia-logo-white.svg";
const Footer = () => {
  return (
    <div className="bg-[#5A4427] pb-[50px] pt-[70px]">
      <ScreenContainer>
        <section className="footer flex flex-col">
          <div className="footer-sec-one flex flex-row justify-between">
            <div className="flex flex-row gap-[130px]">
              <div className="flex flex-col gap-[40px]">
                <h2 className="text-[24px] font-bold leading-[30px] text-[#FFFFFF]">
                  Let's Connect!
                  <br />
                  Reach Out to Us Today
                </h2>
                <p className="text-[16px] font-medium leading-[24px] text-[#FFFFFF]">
                  Your Voice Matters! Whether you have
                  questions, ideas
                  <br /> to explore, we're here to listen
                  and collaborate.
                </p>
              </div>
              <div className="mt-auto">
                <button className="h-[46px] w-[160px] bg-[#FFFFFF] text-[14px] font-bold uppercase">
                  contact us
                </button>
              </div>
            </div>
            <div className="mt-auto flex flex-col gap-[12px]">
              <h3 className="text-[24px] font-bold capitalize leading-[30px] text-[#ffffff]">
                follow us on:
              </h3>
              <div className="flex flex-row">
                <ul className="flex flex-row gap-[16px]">
                  <li>
                    <Link href="/">
                      {/* <Image
                        src="/assets/icons/insta-icon.svg"
                        className="h-[40px] w-[40px]"
                        preview={false}
                        alt="instagram"
                      /> */}
                    </Link>
                  </li>
                  <li>
                    <Link href="/">
                      {/* <Image
                        src="/assets/icons/twitter-x-icon.svg"
                        className="h-[40px] w-[40px]"
                        preview={false}
                        alt="twitter"
                      /> */}
                    </Link>
                  </li>
                  <li>
                    <Link href="/">
                      {/* <Image
                        src="/assets/icons/linkedin-icon.svg"
                        className="h-[40px] w-[40px]"
                        preview={false}
                        alt="linkedin"
                      /> */}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* <Divider
            type="horizontal"
            style={{
              borderColor: "#E0D5C1",
              width: "100%",
              margin: "52px 0 50px 0",
            }}
          /> */}
          <div className="footer-sec-two flex flex-row justify-between">
            <div>
              <div className="flex flex-col gap-[10px]">
                <h3 className="text-[20px] font-bold capitalize leading-[23px] text-[#ffffff]">
                  oman investment auhtority
                </h3>
                <p className="flex flex-col gap-[8px]">
                  <span className="text-[16px] font-medium leading-[19px] text-[#ffffff]">
                    Building number: 70
                  </span>
                  <span className="text-[16px] font-medium leading-[19px] text-[#ffffff]">
                    Way number: 3430
                  </span>
                  <span className="text-[16px] font-medium leading-[19px] text-[#ffffff]">
                    Street Name: Jamiat Al Duwal Al Arabiah
                    <br /> Al Khuwair Muscat P.C 100, Oman
                  </span>
                  <span className="text-[16px] font-medium leading-[19px] text-[#ffffff]">
                    Telephone: 968 2474 5100
                  </span>
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-[20px]">
              <div className="flex flex-col gap-[10px]">
                <h3 className="text-[20px] font-bold leading-[23px] text-[#ffffff]">
                  OIA Whistleblowing
                </h3>
                <p className="flex flex-col gap-[8px]">
                  <span className="text-[16px] font-medium leading-[19px] text-[#ffffff]">
                    Email: whistleblowing@oia.gov.com
                  </span>
                  <span className="text-[16px] font-medium leading-[19px] text-[#ffffff]">
                    Telephone: 24745700
                  </span>
                </p>
              </div>
              <div className="flex flex-col gap-[10px]">
                <h3 className="text-[20px] font-bold leading-[23px] text-[#ffffff]">
                  Audit Committee Chairman
                </h3>
                <p className="flex flex-col gap-[8px]">
                  <span className="text-[16px] font-medium leading-[19px] text-[#ffffff]">
                    Email: AC.Chairman@oia.gov.om
                    <br />
                    for general enquiries please email us at
                    <br />
                    info@oia.gov.om
                  </span>
                </p>
              </div>
            </div>
            <div>
              <Link href="https://maps.app.goo.gl/nyXYDzQq1jNX9ZiW6" target="_blank">
                {/* <Image
                  src="/assets/images/google-map-oia.svg"
                  className="h-[195px] w-full max-w-[412px]"
                  alt="oia address"
                  preview={false}
                /> */}
              </Link>
            </div>
          </div>
          {/* <Divider
            type="horizontal"
            style={{
              borderColor: "#E0D5C1",
              width: "100%",
              margin: "52px 0 50px 0",
            }}
          /> */}
          <div className="footer-sec-three">
            <div className="flex flex-row justify-between items-center">
              <div>
                {/* <Image
                  src="/assets/icons/oia-footer-logo.svg"
                  className="h-[50px] w-full max-w-[412px]"
                  alt="oia logo"
                  preview={false}
                /> */}
              </div>
              <div>
                <p className="text-[16px] font-medium leading-[26px] text-[#ffffff]">
                  Copyright &copy; 2024 Oman Investment
                  Authority . All rights reserved
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* <div className="">
          <div className="flex flex-row justify-between">
            <div className="flex flex-row gap-[46px]">
              <div className="flex flex-col gap-[50px]">
                <div>
                  <Image
                    src={oiaLogo}
                    alt="oman investment auhtority"
                    width={140}
                    height={80}
                  />
                </div>
                <div>
                  <p
                    // component={"p"}
                    className="text-[#FFFFFF] text-[16px] leading-[24px] font-DINAMedium"
                  >
                    Your Voice Matters! Whether you have questions, ideas <br />{" "}
                    to explore, we're here to listen and collaborate.
                  </p>
                </div>
              </div>
              <div>
                <ul className="flex flex-col gap-[10px]">
                  {linksFirstSection?.map((link, index) => (
                    <li key={index}>
                      <Link href={link.path}>
                        <p
                          // component={"p"}
                          className="text-[#FFFFFF] text-[16px] leading-[24px] font-DINAMedium uppercase"
                        >
                          {link.name}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <div className="flex flex-row">
                <div className="w-[297px]">
                  <ul className="flex flex-col gap-[10px]">
                    {linksSecondtSection?.map((link, index) => (
                      <li key={index}>
                        <Link href={link.path}>
                          <p
                            // component={"p"}
                            className="text-[#FFFFFF] text-[16px] leading-[24px] font-DINAMedium uppercase"
                          >
                            {link.name}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="flex flex-col gap-[20px]">
                    <p
                      // component={"h3"}
                      className="text-[#FFFFFF] text-[16px] font-medium leading-[24px]"
                    >
                      Follow us
                    </p>
                    <ul className="flex flex-row gap-[16px]">
                      {socialLinks?.map((link, index) => (
                        <li key={index}>
                          <Link href={link.path}>{""}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#DED2BD] w-full h-[1px] my-[30px]"></div>
          <div className="">
            <p
              // component={"p"}
              className="text-[16px] text-[#FFFFFF] leading-[26px] capitalize font-DINAMedium text-center w-full"
            >
              Copyright &copy; 2023 Oman Investment Authority . All rights
              reserved
            </p>
          </div>
        </div> */}
      </ScreenContainer>
    </div>
  );
};
export default Footer;
