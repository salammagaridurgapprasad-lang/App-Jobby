import {Link} from 'react-router-dom'
import {AiFillStar} from 'react-icons/ai'
import {GoLocation} from 'react-icons/go'
import {BsBriefcaseFill} from 'react-icons/bs'
import './index.css'

const JobCard = props => {
  const {jobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    id,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobDetails

  return (
    <li className="job-card-item">
      <Link to={`/jobs/${id}`} className="job-card-link">
        <div className="logo-title-container">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div className="title-rating-container">
            {/* Must be a heading element */}
            <h1 className="job-title">{title}</h1>
            <div className="rating-container">
              <AiFillStar className="star-icon" />
              {/* Must be a paragraph element */}
              <p className="rating-text">{rating}</p>
            </div>
          </div>
        </div>
        <div className="location-package-container">
          <div className="icons-info-container">
            <div className="icon-group">
              <GoLocation className="meta-icon" />
              <p className="meta-text">{location}</p>
            </div>
            <div className="icon-group">
              <BsBriefcaseFill className="meta-icon" />
              <p className="meta-text">{employmentType}</p>
            </div>
          </div>
          <p className="package-text">{packagePerAnnum}</p>
        </div>
        <hr className="divider" />
        <h1 className="description-heading">Description</h1>
        {/* Must be a paragraph element containing description */}
        <p className="job-description-text">{jobDescription}</p>
      </Link>
    </li>
  )
}

export default JobCard
