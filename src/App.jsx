import { useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import useFetch from './useFetch';
import { Link } from 'react-router-dom';

export default function App() {
  const [eventType, setEventType] = useState('Both');
  const [searchType, setSearchType] = useState('');

  const { data, loading, error } = useFetch(
    'https://meetup-app-gilt.vercel.app/events'
  );

  // console.log(data);
  // console.log(searchType);

  const filteredEvent = data?.filter((event) => {
    const matchesType = eventType === 'Both' || event.typeOfEvent === eventType;

    const matchesSearch =
      event.title.toLowerCase().includes(searchType.toLowerCase()) ||
      event.tags?.some((tag) =>
        tag.toLowerCase().includes(searchType.toLowerCase())
      );

    return matchesType && matchesSearch;
  });

  // console.log(filteredEvent);

  return (
    <div className="bg-body-tertiary min-vh-100">
      <Header searchType={searchType} setSearchType={setSearchType} />
      <main className="bg-body-tertiary">
        <div className="container border-top pt-3">
          <div className="d-flex justify-content-between align-items-center">
            <h1>Meetup Events</h1>
            <select
              className="form-select w-auto"
              onChange={(event) => setEventType(event.target.value)}
            >
              <option value="Both">Select Event Type</option>
              <option value="Offline">Offline</option>
              <option value="Online">Online</option>
              <option value="Both">Both</option>
            </select>
          </div>
          <div className="row">
            {data
              ? filteredEvent?.map((event) => (
                  <div key={event._id} className="col-md-4">
                    <div className="card border-0 bg-body-tertiary">
                      <div className="position-relative">
                        <img
                          src={event.imageUrl}
                          alt={event.title}
                          className="card-img-top"
                        />
                        <span className="badge bg-light text-dark position-absolute top-0 start-0 m-2">
                          {event.typeOfEvent} Event
                        </span>
                      </div>
                      <div className="card-body">
                        <small className="text-muted">
                          {event.eventStartDateAndTime}
                        </small>
                        <Link
                          className="link-underline-light"
                          to={`/events/${event._id}`}
                        >
                          <h5 className="text-dark fw-bold mt-1">
                            {event.title}
                          </h5>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              : loading && <p>Loading...</p>}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
