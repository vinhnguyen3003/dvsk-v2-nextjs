import { ReactNode } from "react";

interface Props {
  header: ReactNode;
  renderSocial?: ReactNode;
  body: ReactNode;
}

export const LayoutAuthForm = (props: Props) => {
  const { header, body } = props;
  return (
    <div className="z-10 mt-20 flex w-full flex-col bg-white px-6 py-8 lg:mt-0 lg:max-w-md lg:rounded-2xl lg:shadow-md">
      {header}

      {body}
    </div>
  );
};
