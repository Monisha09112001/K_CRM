import CardContainer from "../Components/CardContainer";
import CustomButton from "../Components/CustomButton";
import "../Styles/main.scss";
import {
  AttachmentsIcon,
  CloseActivityIcon,
  EmailIcon,
  InvitedMeetingsIcon,
  NotesIcon,
  OpenActivityIcon,
  premiumUserIcon,
  RelatedlistIcon,
  SocialIcon,
  SocialUserIcon,
  UserImage,
} from "../Utilities/Icons";

const ViewLead = ({setView,view}) => {
  return (
    <>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <h3>Lead Detils</h3>
<CustomButton btntext="Back" onclick={()=>setView(!view)}/>
    </div>
      <section>
        <div className="user-container" style={{ marginTop: 20 }}>
          <div className="user-left-container">
            <img src={UserImage} alt="UserImage" />
            <div className="user-name-container">
              <p>
                Thomas Fleming{" "}
                <img src={premiumUserIcon} alt="premiumUserIcon" />
              </p>
              <p>Oh My Goodknits Inc</p>
            </div>
          </div>

          <div className="user-right-container">
            <p>
              Last contacted on : <strong>24-jan-2025</strong>
            </p>
            <div className="btn-container">
              <CustomButton btntext="Send Email" />
              <CustomButton btntext="Convert" istransparant={true} />
              <CustomButton btntext="Edit" istransparant={true} />
            </div>
          </div>
        </div>
      </section>

      <div className="lead-container">
        {/* Sidebar */}
        <div className="relatedlist-maincontainer">
          <div className="header-style">
            <img
              src={RelatedlistIcon}
              alt="RelatedlistIcon"
              style={{ width: 10 }}
            />
            <h3>Related Lists</h3>
          </div>
          <div className="related-list-container">
            <div className="section-header">
              <img src={NotesIcon} alt="NotesIcon" />
              <p>Notes</p>
            </div>
            <div className="section-header">
              <img src={AttachmentsIcon} alt="AttachmentsIcon" />
              <p>Attachments</p>
            </div>

            <div className="section-header">
              <img src={OpenActivityIcon} alt="OpenActivityIcon" />
              <p>Open Activities</p>
            </div>

            <div className="section-header">
              <img src={CloseActivityIcon} alt="CloseActivityIcon" />
              <p>Closed Activities</p>
            </div>

            <div className="section-header">
              <img src={InvitedMeetingsIcon} alt="InvitedMeetingsIcon" />
              <p>Invited Meetings</p>
            </div>

            <div className="section-header">
              <img src={EmailIcon} alt="EmailIcon" />
              <p>Emails</p>
            </div>

            <div className="section-header">
              <img src={SocialIcon} alt="SocialIcon" />
              <p>Social</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="lead-content">
          {/* Tabs */}
          <div className="tabs">
            <button className="active">Overview</button>
            <button>Timeline</button>
          </div>

          {/* Overview Section */}
          <div className="overview-card">
            <div className="row">
              <span className="label">Lead Owner</span>
              <span className="value">Nakul</span>
            </div>
            <div className="row">
              <span className="label">Email</span>
              <span className="value">nakul@gmail.com</span>
            </div>
            <div className="row">
              <span className="label">Phone</span>
              <span className="value">+91 9876594567</span>
            </div>
            <div className="row">
              <span className="label">Mobile</span>
              <span className="value">(555) 876-9569</span>
            </div>
            <div className="row">
              <span className="label">Lead Status</span>
              <span className="value">Completed</span>
            </div>
          </div>

          <div className="hidelead-whole-container">
            {/* Lead Details */}
            <CardContainer headertext="Lead Details">
              <section className="details-card">
                <h3>Lead Information</h3>
                <div className="grid" style={{ marginBottom: 20 }}>
                  <div>
                    <div className="row">
                      <span className="label">Lead Owner</span>
                      <span className="value">Nakul</span>
                    </div>

                    <div className="row">
                      <span className="label">Title</span>
                      <span className="value">Director of Sales</span>
                    </div>

                    <div className="row">
                      <span className="label">Phone</span>
                      <span className="value">+91 9876954567</span>
                    </div>

                    <div className="row">
                      <span className="label">Mobile</span>
                      <span className="value">(555) 876-9569</span>
                    </div>

                    <div className="row">
                      <span className="label">Lead Source</span>
                      <span className="value">Advertisement</span>
                    </div>

                    <div className="row">
                      <span className="label">Industry</span>
                      <span className="value">Data/Telecom OEM</span>
                    </div>

                    <div className="row">
                      <span className="label">Annual Revenue</span>
                      <span className="value">$200,000.00</span>
                    </div>
                  </div>
                  <div>
                    <div className="row">
                      <span className="label">Company</span>
                      <span className="value">Oh My Goodknits Inc</span>
                    </div>

                    <div className="row">
                      <span className="label">Lead Name</span>
                      <span className="value">Ms. Carrisa Kidman</span>
                    </div>

                    <div className="row">
                      <span className="label">Email</span>
                      <span className="value">carrisa-kidman@yahoo.com</span>
                    </div>

                    <div className="row">
                      <span className="label">Website</span>
                      <span className="value">http://www.hsdjfhjsdfds.com</span>
                    </div>

                    <div className="row">
                      <span className="label">Lead Status</span>
                      <span className="value">Contact in future</span>
                    </div>

                    <div className="row">
                      <span className="label">Skype ID</span>
                      <span className="value">carrisa-kidman</span>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <h3>Address Information</h3>
                <div className="grid" style={{ marginBottom: 20 }}>
                  <div>
                    <div className="row">
                      <span className="label">Street</span>
                      <span className="value">5 Boston Ave #88</span>
                    </div>
                    <div className="row">
                      <span className="label">State</span>
                      <span className="value">SD</span>
                    </div>

                    <div className="row">
                      <span className="label">Country</span>
                      <span className="value">United States</span>
                    </div>
                  </div>

                  <div>
                    <div className="row">
                      <span className="label">City</span>
                      <span className="value">Sioux Falls</span>
                    </div>
                    <div className="row">
                      <span className="label">Zip Code</span>
                      <span className="value">57854</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <h3>Description Information</h3>
                <div className="row">
                  <span className="label">Description</span>
                  <span className="value">[-]</span>
                </div>
              </section>
            </CardContainer>

            {/* Notes */}
            <CardContainer headertext="Notes" btntext="Compose Email">
              <textarea
                placeholder="Add a note"
                className="textArea"
              ></textarea>
            </CardContainer>

            {/* Attachments*/}
            <CardContainer
              headertext="Attachments"
              btntext="Attach"
              isNodata
            ></CardContainer>

            {/* Open Activities */}
            <CardContainer
              headertext="Open Activities"
              btntext="Add New"
              isNodata
            ></CardContainer>

            {/* closed Activities */}
            <CardContainer
              headertext="Closed Activities"
              isNodata
            ></CardContainer>

            {/* Invited Meetings */}
            <CardContainer
              headertext="Invited Meetings"
              isNodata
            ></CardContainer>

            {/* Emails */}
            <CardContainer
              headertext="Email"
              btntext="Compose Email"
              isNodata
            ></CardContainer>

            {/* Campaigns */}
            <CardContainer
              headertext="Campaigns"
              btntext="Add Campaigns"
              isNodata
            ></CardContainer>

            {/* Social */}
            <CardContainer headertext="Social" isNodata>
              <div></div>
            </CardContainer>
          </div>
        </main>
      </div>
    </>
  );
};

export default ViewLead;
