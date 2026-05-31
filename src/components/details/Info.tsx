import { FaRegHeart } from "react-icons/fa6";
import type { Arrangement } from "../../models/Arrangement";
import { BiMinus, BiPlus } from "react-icons/bi";

interface DetailsProps {
  arrangement: Arrangement | undefined;
}

const Info: React.FC<DetailsProps> = ({ arrangement }) => {
  return (
    <div className="max-w-250 mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="relative">
          <img
            src={arrangement?.image}
            alt={arrangement?.title}
            className="w-full h-96 object-cover"
          />
          <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full">
            -{arrangement?.discount}% OFF
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl text-gray-900 mb-2">
                {arrangement?.title}
              </h1>
              <div className="flex items-center text-gray-600 space-x-4">
                <div className="flex items-center">
                  {arrangement?.destination}, {arrangement?.country}
                </div>
                <div className="flex items-center">{arrangement?.date}</div>
              </div>
            </div>

            <div className="p-3 rounded-full bg-(--bg) text-2xl text-(--heading) cursor-pointer">
              <FaRegHeart />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl text-gray-900 mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed">
              {arrangement?.description}
            </p>
          </div>

          <div className="mb-8">
            <span className="inline-block bg-(--text-light) text-(--heading) px-3 py-1 rounded-lg">
              {arrangement?.type}
            </span>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl text-gray-900 mb-6">Combine Your Offer</h2>

            <div className="bg-gray-50 rounded-xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg text-gray-900">Additional Days</h3>
                  <p className="text-sm text-gray-600">$120 per day</p>
                </div>
                <div className="flex items-center space-x-4">
                  <button className="bg-white border border-gray-300 p-2 rounded-lg hover:bg-gray-100">
                    <BiMinus className="w-5 h-5 text-gray-600" />
                  </button>
                  <span className="text-xl text-gray-900 w-12 text-center">
                    0
                  </span>
                  <button className="bg-white border border-gray-300 p-2 rounded-lg hover:bg-gray-100">
                    <BiPlus className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg text-gray-900">Airport Transfer</h3>
                  <p className="text-sm text-gray-600">$150 round trip</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg text-gray-900">Guided Excursions</h3>
                  <p className="text-sm text-gray-600">$80 per excursion</p>
                </div>
                <div className="flex items-center space-x-4">
                  <button className="bg-white border border-gray-300 p-2 rounded-lg hover:bg-gray-100">
                    <BiMinus className="w-5 h-5 text-gray-600" />
                  </button>
                  <span className="text-xl text-gray-900 w-12 text-center">
                    0
                  </span>
                  <button className="bg-white border border-gray-300 p-2 rounded-lg hover:bg-gray-100">
                    <BiPlus className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 mt-8">
            <div className="bg-indigo-50 rounded-xl p-6">
              <h2 className="text-2xl text-gray-900 mb-4">Price Summary</h2>

              <div className="space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Base Price</span>
                  <span>${arrangement?.price}</span>
                </div>

                <div className="border-t border-indigo-200 pt-3 mt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl text-gray-900">Total Price</span>
                    <span className="text-3xl text-indigo-600"></span>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors text-lg cursor-pointer">
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Info;
