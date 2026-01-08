import { ReactNode } from "react";

interface Props {
  header: ReactNode;
  renderSocial?: ReactNode;
  body: ReactNode;
}

export const LayoutAuthForm = (props: Props) => {
  const { header, body } = props;
  return (
    <div className="z-10 mt-[64px] flex w-full flex-col bg-whiteBase px-6 py-8 lg:mt-0 lg:max-h-[80vh] lg:max-w-md lg:rounded-2xl lg:shadow-md">
      {header}

      {body}
    </div>
  );
};
