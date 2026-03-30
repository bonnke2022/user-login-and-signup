import Image from "next/image";

const page = () => {
  return (
    <div>
      <h1>Images</h1>
      <Image
        alt="Boy"
        src="/boy.png"
        width="500"
        height="500"
        unoptimized
        priority={false}
      />
    </div>
  );
};

export default page;
