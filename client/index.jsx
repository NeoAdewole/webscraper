import { react } from 'react';

class JobDisplay extends react.Component {

    constructor(props){
        super(props);
        this.state = {
            jobs: []
        }
    }

    componentDidMount() {
        console.log('We are React...ive');
    }

    renderJobs(){
        let job = {title: 'Head Master', summary: 'Knocking heads...', location: 'Winnipeg', url: 'indeed.com'}
        return (
            <div class="singlejob">
                <h4>Title: ${job.title}</h4>
                <p>Summary: ${job.summary}</p>
                <p>Location: ${job.location}</p>
                <a href={`${job.url}`} target="_blank"> See more</a>
            </div>
        );

        // let body = "body");
        // $.get("http://localhost:4000", (data) => {
        //     console.log(data);
        //     data.forEach(job => {
                
    
        //         body.append(template);
        //     }
        // }
    }

}


export default JobDisplay;