import React from 'react';
import Marquee from 'react-fast-marquee';

const BreakingNews = () => {
    return (
        <div className='flex justify-between gap-4 items-center bg-gray-200 py-4 px-2 container mx-auto'>
            <button className='btn bg-pink-500 text-white'>Latest News</button>
            <Marquee pauseOnHover={true} speed={50}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit accusamus officiis eaque consequuntur, perferendis expedita vitae, explicabo, earum hic iure quibusdam dolore repellat reiciendis quod blanditiis maiores odio aliquid. In totam minus quis! Quo aliquid expedita quas in, fugit culpa sint quasi maxime error. Eveniet nam natus explicabo quasi pariatur officia numquam tempore? Aspernatur facere corrupti odit sapiente. Minus reiciendis recusandae praesentium blanditiis. Doloribus, optio ad non illo quo ab blanditiis tempora nisi debitis temporibus est incidunt repellat earum vero ducimus modi molestias distinctio id nostrum laborum saepe dicta hic mollitia! Cupiditate quidem aliquam ad. Voluptate fugiat a mollitia, omnis eum tempora? Dolor a vel dolores aperiam. Id quibusdam cupiditate suscipit beatae, voluptatem ratione. Eaque numquam harum alias possimus quaerat perferendis est architecto, totam deleniti unde ipsa inventore sit tempora! Consequuntur asperiores maxime ab vero, sunt esse accusamus veniam voluptatibus aliquid, harum, itaque beatae? Modi ad omnis velit unde cupiditate corrupti provident corporis quis doloribus repellendus nobis error sapiente dolorum rem fuga labore, quo voluptatibus soluta vel officia culpa reiciendis, odio neque eos. Doloremque nostrum temporibus esse aliquam beatae ipsam numquam nam explicabo vero? Nesciunt harum vel voluptate fugiat suscipit expedita ea quas hic, aliquam, corrupti ab eligendi accusantium ut?
            </Marquee>
        </div>
    );
};

export default BreakingNews;