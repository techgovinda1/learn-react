import React from "react"
import Header from "./Header";
import Facts from "./Facts";
import Profile  from "./Profile";
import Footer from "./Footer";
import profiles from "./data";

export default function App() {
  const availableProfiles = profiles.filter(
    profile => profile.isAvailable
  )

  // filter keeps every match. Exactly 3 years does not qualify.
  const experiencedProfiles = profiles.filter(
    profile => profile.experience > 3
  )

  //5 years of experience
  const experienedFiveYear = profiles.filter( profile => profile.experience >= 5);

  //first profile > 6 years experience
  const seletedMoreSixY = profiles.find(
    profile => profile.experience > 6;
  );

  // find stops at the first match. It returns undefined if everyone is available.
  const firstBusy = profiles.find(profile => !profile.isAvailable)

  // Start at 0 and add each person's years to the running total.
  const totalYears = profiles.reduce(
    (sum, profile) => sum + profile.experience,
    0
  )

  // Use all profiles for the average and avoid dividing by zero.
  const averageYears = profiles.length > 0
    ? (totalYears / profiles.length).toFixed(1)
    : "N/A"

  return (
    <>
      <Header>Day 01 / 07</Header>
      <main>
        <Facts />
        <h2>Team summary</h2>
        <div>Total profiles: {profiles.length}</div>
        <div>Available: {availableProfiles.length}</div>
        <div>Busy: {profiles.length - availableProfiles.length}</div>
        <div>First busy profile: {firstBusy?.name ?? "None"}</div>
        <div>Combined experience (years): {totalYears}</div>
        <div>Average experience (years): {averageYears}</div>
        <div>5 year experience (years): {experienedFiveYear}</div>
        <div>6 + year experience (years): {seletedMoreSixY}</div>

        <h2>More than 3 years of experience ({experiencedProfiles.length})</h2>
        <ul>
          {experiencedProfiles.map(profile => (
            <li key={profile.id}>{profile.name} — {profile.experience} years</li>
          ))}
        </ul>

        <h2>All profiles</h2>
        {profiles.map(profile => (
          <Profile key={profile.id} {...profile} />
        ))}
        
      </main>
      <Footer name="Govinda Dahal"/>
    </>
  )
}
