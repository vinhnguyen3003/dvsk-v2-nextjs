import { ReactNode } from "react";

interface Props {
  header: ReactNode;
  renderSocial?: ReactNode;
  body: ReactNode;
}

export const LayoutAuthForm = (props: Props) => {
  const { header, body } = props;
  return (
    <div className="z-10 flex w-full flex-col px-6 py-8 lg:max-w-md lg:rounded-2xl lg:bg-white lg:shadow-md">
      {header}

      {body}
    </div>
  );
};
