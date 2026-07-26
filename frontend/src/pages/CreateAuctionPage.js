import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CreateAuctionPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startingBid: '',
    endTime: '',
    imageUrl: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { title, description, startingBid, endTime, imageUrl } = formData;

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const onSubmit = async e => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !startingBid || !endTime || !imageUrl.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    if (new Date(endTime) <= new Date()) {
      setError('End date must be in the future.');
      return;
    }

    if (parseInt(startingBid) < 1) {
      setError('Starting bid must be at least ₹1.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const auctionData = {
        ...formData,
        startingBid: parseInt(startingBid)
      };

      const res = await api.post('/auctions', auctionData);
      navigate(`/auctions/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to create auction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getMinDateTime = () => {
    const now = new Date();
    const localDateTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return localDateTime.toISOString().slice(0, 16);
  };

  return (
    <div className="newsprint-texture min-h-screen bg-paper px-4 py-12 text-ink">
      <div className="mx-auto max-w-2xl">
        {/* Section head */}
        <div className="mb-8 border-b-4 border-double border-ink pb-6 text-center">
          <p className="label-meta text-neutral-500">Classifieds Desk — Form 7-A</p>
          <h1 className="mt-2 font-serif text-4xl font-black tracking-tight lg:text-5xl">
            File a New Listing
          </h1>
          <p className="mt-3 font-body text-sm text-neutral-600">
            Submit your lot for tomorrow's edition of the live block
          </p>
        </div>

        <div className="hard-shadow-hover border border-ink bg-paper p-8 sm:p-10">
          {error && (
            <div
              className="mb-6 border border-editorial px-4 py-3 text-center font-sans text-sm text-editorial"
              role="alert"
            >
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label htmlFor="title" className="label-meta mb-2 block text-neutral-600">
                Lot Headline *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={title}
                onChange={onChange}
                className="input-newsprint"
                placeholder="e.g. Vintage Rolex Submariner"
                maxLength="100"
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="label-meta mb-2 block text-neutral-600">
                Full Report (Description) *
              </label>
              <textarea
                id="description"
                name="description"
                value={description}
                onChange={onChange}
                className="input-newsprint resize-y"
                placeholder="Describe condition, specifications, and provenance…"
                rows="4"
                maxLength="500"
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="startingBid" className="label-meta mb-2 block text-neutral-600">
                  Opening Bid (₹) *
                </label>
                <input
                  type="number"
                  id="startingBid"
                  name="startingBid"
                  value={startingBid}
                  onChange={onChange}
                  className="input-newsprint"
                  min="1"
                  placeholder="500"
                  required
                />
              </div>

              <div>
                <label htmlFor="endTime" className="label-meta mb-2 block text-neutral-600">
                  Press Stop (End Time) *
                </label>
                <input
                  type="datetime-local"
                  id="endTime"
                  name="endTime"
                  value={endTime}
                  onChange={onChange}
                  className="input-newsprint"
                  min={getMinDateTime()}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="imageUrl" className="label-meta mb-2 block text-neutral-600">
                Photograph URL *
              </label>
              <input
                type="url"
                id="imageUrl"
                name="imageUrl"
                value={imageUrl}
                onChange={onChange}
                className="input-newsprint"
                placeholder="https://images.unsplash.com/photo-…"
                required
              />
              {imageUrl && (
                <div className="relative mt-4 aspect-video border border-ink bg-neutral-200">
                  <div className="halftone pointer-events-none absolute inset-0 z-10 opacity-10" />
                  <img
                    src={imageUrl}
                    alt="Listing photograph preview"
                    className="h-full w-full object-cover grayscale"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <p className="label-meta absolute bottom-0 left-0 z-20 w-full border-t border-ink bg-paper p-2 text-neutral-500">
                    Fig. Preview — how the photograph will print
                  </p>
                </div>
              )}
            </div>

            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Filing with the desk…' : 'Publish to the Block'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateAuctionPage;
