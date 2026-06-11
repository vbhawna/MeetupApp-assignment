import { useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Header from '../components/Header';
import useFetch from '../useFetch';

export default function EventDetails() {
  const eventId = useParams();
  // console.log(eventId);
  const { data, loading, error } = useFetch(
    `https://meetup-app-gilt.vercel.app/events/${eventId.eventId}`
  );

  // console.log(data);
  // console.log(data.location);
  return (
    <div className="bg-body-tertiary min-vh-100">
      <Header />
      <main className="bg-body-tertiary">
        <div className="container">
          <div className="row border-top py-4">
            {data ? (
              <>
                <div className="col-md-6">
                  <h3 className="mb-3">{data.title}</h3>
                  <p className="mb-0">Hosted by: </p>
                  <h6 className="fw-bold mb-4">{data.hostedBy}</h6>
                  <img
                    src={data.imageUrl}
                    alt={data.title}
                    className="img-fluid"
                  />
                  <h5 className="fw-bold mt-4">Details:</h5>
                  <p className="mt-3">{data.details}</p>
                  <h5 className="fw-bold mt-3">Additional Information:</h5>
                  <p className="mb-1">
                    <b>Dress Code: </b>
                    {data.dressCode}
                  </p>
                  <p>
                    <b>Age Restrictions: </b>
                    {data.ageRestrictions}
                  </p>
                  <h5 className="fw-bold">Event Tags</h5>
                  <div className="d-flex gap-4">
                    {data.tags.map((tag) => (
                      <span className="badge bg-danger fs-6 px-3 py-2">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-md-1"></div>
                <div className="col-md-5">
                  <div className="card border-0">
                    <div className="card-body py-4 px-4">
                      <div className="d-flex mb-3">
                        <span className="me-2 mt-2">🕔</span>
                        <div>
                          <blockquote class="blockquote">
                            <div>{data.eventStartDateAndTime} to</div>
                            <div>{data.eventStartDateAndTime}</div>
                          </blockquote>
                        </div>
                      </div>
                      <div className="d-flex mb-3">
                        <span className="me-2 mt-2">📍</span>
                        <div>
                          {data.typeOfEvent === 'Online' ? (
                            <blockquote class="blockquote">
                              <div>{data.location}</div>
                            </blockquote>
                          ) : (
                            <>
                              <blockquote class="blockquote">
                                <div>
                                  {data.location.substring(
                                    0,
                                    data.location.indexOf(',')
                                  )}
                                </div>

                                <div>
                                  {data.location.substring(
                                    data.location.indexOf(',') + 2,
                                    data.location.length
                                  )}
                                </div>
                              </blockquote>
                            </>
                          )}
                        </div>
                      </div>
                      <blockquote class="blockquote mb-3">
                        <p>₹ {data.fee.toLocaleString()}</p>
                      </blockquote>
                    </div>
                  </div>

                  <div className="py-5">
                    <h5 className="fw-bold">
                      Speakers: ({data.speakers.length})
                    </h5>
                    <div className="d-flex gap-3 py-2">
                      {data.speakers.map((speaker) => (
                        <div className="card text-center border-0">
                          <div className="card-body">
                            <img
                              src={speaker.imageUrl}
                              alt={speaker.name}
                              className="rounded-circle mb-3"
                              width="80"
                              height="80"
                            />
                            <h5 className="fw-bold">{speaker.name}</h5>
                            <p className="text-muted">{speaker.position}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              loading && <p>Loading...</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
