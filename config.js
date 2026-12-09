/* =====================================================================
   CONFIG — edit everything here. No other code needs to change.
   ===================================================================== */
const CONFIG = {
  name: "AXT SERVER",
  shortName: "AXT.",          // short logo text in the navbar
  tagline: "Play, build, and compete in an exciting Minecraft world. Join the adventure today!",
  footerDesc: "AXT SERVER is a Java survival SMP community. Build, explore and compete with friends.",
  bannerImage: "images/banner.jpg",   // path or URL of your banner image
  nav: [["Home","#home"],["Servers","#servers"],["Community","#community"],["Creators","#creators"]],
  servers: [   // add / remove / duplicate freely. logo: image URL or "" | port: number, or "" to hide it | edition: "Java" or "Bedrock"
    {name:"AXT Survival SMP", ip:"play.axtserver.net", logo:"", port:25565, edition:"Java", categories:[["JAVA","blue"],["SURVIVAL","green"],["SMP","purple"]], online:true},
    {name:"AXT Lifesteal", ip:"life.axtserver.net", logo:"", port:25565, edition:"Java", categories:[["JAVA","blue"],["SURVIVAL","green"],["SMP","purple"]], online:true},
    {name:"AXT Skyblock", ip:"sky.axtserver.net", logo:"", port:25565, edition:"Java", categories:[["JAVA","blue"],["SURVIVAL","green"],["SMP","purple"]], online:true}
  ],
  community: [ // more cards can be added. icon: "discord" | "youtube" | "instagram" | "facebook" | any emoji. handle = text under the name
    {icon:"discord", name:"AXT Discord", handle:"discord.gg/axtserver", desc:"Chat with players, get support and join events.", button:"Join Discord", url:"https://discord.gg/YOUR-INVITE", color:"#5865F2"}
  ],
  creators: [  // more creators/platforms can be added
    {icon:"youtube", platform:"YouTube", name:"@AXTServer", desc:"Gameplay, trailers and tutorials.", url:"https://youtube.com/@YOUR-CHANNEL", color:"#ff0033"},
    {icon:"instagram", platform:"Instagram", name:"@axtserver", desc:"Screenshots, news and behind the scenes.", url:"https://instagram.com/YOUR-HANDLE", color:"#d6249f"}
  ],
  readme: [    // [heading, text or [list items]]
    ["About", "AXT SERVER is a community Java Edition survival SMP."],
    ["Rules", ["Be respectful to every player.","No cheating, x-ray or exploits.","No griefing or stealing.","No spam or advertising."]],
    ["How to Join", ["Open Minecraft Java Edition.","Go to Multiplayer → Add Server.","Paste the server IP and press Join."]],
    ["Announcements", "Write your latest news here."]
  ],
  /* AUTH: real accounts via Firebase Authentication (free). Setup:
     1) console.firebase.google.com → create project → Build → Authentication → enable Email/Password
     2) Project settings → Your apps → Web app → copy the config below
     3) Authentication → Settings → Authorized domains → add your website domain
     Passwords are hashed and stored by Firebase; this site never sees or stores them. */
  firebase: { apiKey:"", authDomain:"", projectId:"", appId:"" }
};
