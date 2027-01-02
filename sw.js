const root=self.registration.scope,cache=root+'v0.6.284-beta';
const releaseCache07=k=>k.startsWith(root)&&/^v\d+\.\d+\.\d+-(?:beta|recovery)$/.test(k.slice(root.length));
const previewCache07=k=>k.startsWith(root)&&/^v\d+\.\d+\.\d+-beta-games07-preview-[a-f0-9]{16}$/.test(k.slice(root.length));
const sunsetKey07='sunset/index.html',sunsetCache07=root+'games-lumora-13';
function temporaryURL07(url){
 const q=new URL(url,root).searchParams;
 return q.getAll('session').includes('temporary')||q.has('return196')
}
async function temporaryRequest07(e){
 if(temporaryURL07(e.request.url))return true;
 if(!e.clientId||!self.clients.get)return false;
 try{const source=await self.clients.get(e.clientId);return !!source&&temporaryURL07(source.url)}catch{return true}
}
const workWindow07=url=>url?.startsWith(root)&&!url.startsWith(root+'racing/')&&!url.startsWith(root+'sunset/')&&!temporaryURL07(url);
const core41=['sunset-score.js','play14.js','lumora.webp','games-gate222.js','games-sync222.js','games-validate222.js','race-adapter.js','games-cloud222.js','fit156-meteor.webp','fit156-sakura.webp','art152-astral.webp','art152-celestial.webp','art152-crimson.webp','art152-emerald-arena.webp','art152-emerald-touring.webp','art152-midnight.webp','art152-neon-circuit.webp','art152-prism.webp','art152-royal-arena.webp','art152-sentinel.webp','art152-solar.webp','art152-stellar.webp','art152-storm.webp','art152-strawberry.webp','art152-sunset.webp','art152-tokyo.webp','art152-velvet.webp','art152-verdant.webp','art152-winter.webp','smartArt151.js','themes150.js','themes150.css','premium6112-amethyst-bg.webp','premium6112-amethyst-still.webp','premium6112-amethyst.webp','premium6112-citrine-bg.webp','premium6112-citrine-still.webp','premium6112-citrine.webp','premium6112-crown-bg.webp','premium6112-crown-still.webp','premium6112-crown.webp','premium6112-diamond-bg.webp','premium6112-diamond-still.webp','premium6112-diamond.webp','premium6112-emerald-bg.webp','premium6112-emerald-still.webp','premium6112-emerald.webp','premium6112-gold-bg.webp','premium6112-gold-still.webp','premium6112-gold.webp','premium6112-obsidian-bg.webp','premium6112-obsidian-still.webp','premium6112-obsidian.webp','premium6112-opal-bg.webp','premium6112-opal-still.webp','premium6112-opal.webp','premium6112-ruby-bg.webp','premium6112-ruby-still.webp','premium6112-ruby.webp','premium6112-sapphire-bg.webp','premium6112-sapphire-still.webp','premium6112-sapphire.webp','font-ba344451eab25b21.woff2','font-2c8d792869818ecb.woff2','font-06b16db7a969135d.woff2','font-54d9a78b7ff60b68.woff2','font-ddb8c66035104e23.woff2','font-2a2d9c22c9863086.woff2','font-8d230115e58faa2e.woff2','font-4a44e6b11ccc88bc.woff2','font-7607354f1c7c3aff.woff2','font-8bfb02595f5ea5b0.woff2','font-bd73278ee0c50041.woff2','font-7989ccc7770f5aef.woff2','font-2add7d60b1cd2ab8.woff2','font-b5a37861949c4489.woff2','font-b1bef1f03a77a36f.woff2','font-2d603982caea60f1.woff2','font-691cd1d9b4c0cdf3.woff2','font-09472f217ad1ebb6.woff2','font-408f20ae9895ceef.woff2','font-1afa0e5e08c2e1ac.woff2','font-8c2def024c1bf31a.woff2','font-2f7335119075b207.woff2','font-e0c764a8e9e1cce9.woff2','font-42898ad49a6b23f3.woff2','font-18be452724bfdc23.woff2','font-79bfdab9ba467e26.woff2','font-4fbe8dd9c23b1fd6.woff2','font-8ca0880997847953.woff2','font-4a259dde317e08aa.woff2','font-a3b66800e9aa36bd.woff2','badges632.webp','gems624-crown.webp','gems624-gold.webp','gems624-diamond.webp','gems624-emerald.webp','gems624-sapphire.webp','gems624-amethyst.webp','gems624-ruby.webp','gems624-citrine.webp','gems624-obsidian.webp','gems624-opal.webp','dateRoll667.js','dateRoll667.css','modal616.js','system612.js','system612.css','performance69.js','pets695.js','pets696-walk.webp','pets697-walk.webp','pets695-room.webp','pets703-garden.webp','pets703-dream.webp','pets703-items.webp','pets704-kitchen.webp','pets704-bath.webp','pets704-play.webp','pets703-greet.mp3','pets703-food.mp3','pets703-joy.mp3','pets703-hygiene.mp3','pets703-energy.mp3','pets695-sit.webp','pets695-walk1.webp','pets695-walk2.webp','pets695-sleep.webp','pets675.js','pets681.js','pets684.js','pets678.js','pets675.css','pets675-atlas.webp','pets686-actions.webp','pets688-luna.webp','pets688-avatar.webp','pets689-moon.webp','pets688-nav.webp','passport60.js','passport60.css','mood51.js','mood51.css','delivery50.js','delivery50.css','./','index.html','intro13.js','setup20.js','setup20.css','desk40.js','desk40.css','work.css','schedule131.js','payroll.js','smart117.js','lumi125.js','scan126.js','scan128.js','scan129.js','scan136.js','scan137.js','scan138.js','scan139.js','scan140.js','scan141.js','scan142.js','scan143.js','scan142-model.js','scan143-model.js','scan141-model.js','scan137-model.js','scan129-model.js','LICENSE-scan129.txt','smart127.js','centre130.js','finance132.js','audit133.js','automation135.js','work.js','home21.css','reminders19.js','reminders19.css','driver.js','driver.css','fun14.js','fun14.css','v3.js','v3.css','languages.js','l4107.js','l4106.js','l4105.js','fx32.js','gallery31.js','energy41.js','energy41.css','studio33.js','studio144.js','direct145.js','interface146.js','interface146.css','studio144.css','beta.js','beta.css','art01.js','studio33.css','fx32.css','leave119.js','leave120.js','leave121.js','leave122.js','engine123.js','engine124.js','app.js','extras.js','config.js','cloud.js','sdk.js','style.css','layout.css','stats.js','privacy.js','storage186.js','secure181.js','e2ee182.js','verify31.js','lock31.js','push31.js','releases.js','news.js','manifest.webmanifest','fajranto-180.png','fajranto-192.png','fajranto-512.png','sheet2.webp','scene10.webp','scene11.webp','scene12.webp','scene13.webp','scene15.webp','scene16.webp','secure196.js','temporary8.js','temporary8.css','pairview8.css','access8.css','devices8.css','pairview8.js','access8.js','devices8.js','emergency9.css','privacy9.css','scanner9.css','entry9.css','entry9.js','emergency9.js','privacy9.js','jsQR9.js','scanner9.js','backup10.css','logout10.css','logout10.js','backup10.js','menu-arcade/Fraunces_700Bold_Italic.woff','menu-arcade/HQ.webp','menu-arcade/SA.webp','menu-arcade/back.webp','menu-arcade/drag.webp','menu-arcade/pets.webp','menu-arcade/realm-aurora.webp','menu-arcade/realm-diamond.webp','menu-arcade/realm-inferno.webp','menu-arcade/realm-ocean.webp','menu-arcade/realm-royal.webp','menu-arcade/realm-sakura.webp','menu-arcade/realm-sunset.webp','menu-arcade/wide.webp'];
const gallery41=[...Array.from({length:36},(_,j)=>j+76).filter(i=>![90,91,92,107,108,110].includes(i)).map(i=>'g'+i+'.webp'),'arcade638-cover.webp','frw639-career.webp','frw639-race.webp','frw639-drive.webp','frw639-garage.webp','frw639-tuning.webp','frw639-spins.webp'];
const optional639=['fdr641.js'];
const scanAssets126=['tesseract.min.js','worker.min.js','tesseract-core-lstm.js','tesseract-core-lstm.wasm','eng.traineddata.gz'].map(x=>'ocr126/'+x);
// The manifest covers every shell dependency, plus the game loaded on demand.
const integrity184={"sunset-score.js":"sha256-5VcQvgyE/0ZgtAT6h2y6BHdVlBdSR7eTpEzosALl+58=","play14.js":"sha256-9JYG6r5Ab0sfv2QfrlDvvY1uEm/TCuOqdxfQjE77V+Q=","lumora.webp":"sha256-n9yO4XRLVVRD3kSzoaudTnjXCxB1nMJbMJdrTzrnrVc=","games-gate222.js":"sha256-jmQG9Yt4cHlfAKEZ/2avfJZgMwPEA3T3YbvsfZJ7QFY=","games-sync222.js":"sha256-Oicl58+9PRze+UbEsgBRR87OFpyC15+SwwyoOLlpbS0=","games-validate222.js":"sha256-zJj7FVoaQv0YdNudW/ypWk4MQ2fKsbw8gJuoQER6REI=","race-adapter.js":"sha256-3GzGBsnVjj0e3AB5qUs2yS830DnEKceKBHt/yp/Mq00=","games-cloud222.js":"sha256-ZcIZLx1yvMYI0ypxgHSKCOOUQ4iwmzazRVrCIjUG7hY=","fit156-meteor.webp":"sha256-MAaBs3s2ki2NQbvucCZ/QOjLqblyMok7YpbHsSQ2/18=","fit156-sakura.webp":"sha256-nqAnbFXEfbKoJELnK2LMRkd9vacRs8/sM9RuM7MXOJc=","art152-astral.webp":"sha256-sJcixhmB6wMZiNpab70phuGOr1zgyrnpJVATQEe/+cw=","art152-celestial.webp":"sha256-att4ONVSX5aP6VtiGbUlTF3iMmRe6lauKG3dg5Bfhjs=","art152-crimson.webp":"sha256-H+zBi1r1lLCQFTmaG+E3HyUvVcC34T8mFn24/mVFx5c=","art152-emerald-arena.webp":"sha256-u12uZFZk65K24BgU0hkczMUpmJHYAGIA1ENE2XUILFQ=","art152-emerald-touring.webp":"sha256-WudMtGNieVoLsynqUPRcq01wzxYMH6VIV7IlsjubgGM=","art152-midnight.webp":"sha256-RSoley0zZJnUuiJd64jHXN0+yUPJgckduUFbqRbWQ5w=","art152-neon-circuit.webp":"sha256-tYSTBRkokskrsrqv5+hqlmGvXuaAZlbL+l22BQra4kU=","art152-prism.webp":"sha256-15X7YE/P0xTyEtgbtEb+U5s+GU/6XQYBRFIbpgMYSgg=","art152-royal-arena.webp":"sha256-a+gqQzmb/90Cj8xiPoIEITQZa561RYg2KJykAmW4Xx8=","art152-sentinel.webp":"sha256-oah0Jo6lbfoqIpbHy7wkPQ1B3qlHy18eNSGhbIVdKj0=","art152-solar.webp":"sha256-gAf/gk5G5vZ+TeZab902rd+L9u2cIYALn2He9ti9hWo=","art152-stellar.webp":"sha256-5yWKtAtVTc6U7LGqOvwNWZ38IzPOold/bWJvRlHwW0g=","art152-storm.webp":"sha256-hKszum9k2UI1R44+lwiALp0tH2d3Uwox9cx45kvYNIE=","art152-strawberry.webp":"sha256-fcRNotn4KXqiKU+qNKbuznBoUYvIoJ8nErHZSKeaifA=","art152-sunset.webp":"sha256-vR6aqU9oawz+RBpVPeNGv5yIbhu8PCyVKKp6FKKbXPU=","art152-tokyo.webp":"sha256-a7rrrkItBEQe84Yv0jQVlf8j9wk2xeMlByw0Lo5N5eg=","art152-velvet.webp":"sha256-MLiU7/VjDe36KaFH1Sug4OdUSgCLVWzX8NjNHmTyp90=","art152-verdant.webp":"sha256-tuhYQ7GVN7LzkIt67blsi+B4S2qqcOIUGkk7SlAPmzw=","art152-winter.webp":"sha256-2A/3Ptffw/LceiixfwOAQfHjTjISdZGM/ITruoazttc=","smartArt151.js":"sha256-D5pMKcZivUcsLXyCHJub9tbqj6UWLBhLp60RFA60PWc=","themes150.js":"sha256-iQxw3y7kvaYiq0TvX6JrAFvE+epMswGEXV21H83SH6A=","themes150.css":"sha256-6G1jKwePxQJgfGxXqLUFPIMZpk3juJfdyP4L7RkTwns=","premium6112-amethyst-bg.webp":"sha256-+q/64QKx7D41NpNqgImoE5Ow3VE7ZuAFOb9VvUeiyPk=","premium6112-amethyst-still.webp":"sha256-dOYTE9AOZmr7dfgqxQ5p9Ni/J0Vdu3UJpKzBLohOn6s=","premium6112-amethyst.webp":"sha256-aWf8MadM6ROQOif91DgeS+7diINEncz15E3/CReVq0Q=","premium6112-citrine-bg.webp":"sha256-QT6r8vslZ0jGNARmIlVIuCP+izxIBz/n5X5SYwfl9eo=","premium6112-citrine-still.webp":"sha256-Jl6LU7itm2S0czUltFcncwaRJh8L+ayp2gEjGBmLaa4=","premium6112-citrine.webp":"sha256-eCojw8ldNtI7NSHE4nmxDnuXdDGVNTwwlFcAAs8CW/A=","premium6112-crown-bg.webp":"sha256-4NPLzdr9ZDEL7GLTu5ppmxfccWsFqdfGqN9oniZP7Xk=","premium6112-crown-still.webp":"sha256-O7jq0dpd39XQFr/JmvDPuvrBkcqFvtQ1CPN0DvcPiBQ=","premium6112-crown.webp":"sha256-YjwUaxZORjwm4vNCBsJndn6bcrjDNTrLJfMEXO5cAJA=","premium6112-diamond-bg.webp":"sha256-+lscXxznGCGlU/4vGLjI4F26UUCUGCOb6f6yZDJmDJQ=","premium6112-diamond-still.webp":"sha256-vcxOci2TlRfV8542Oo9VHR7p8Z1ygaZhfDeZCYo8nY8=","premium6112-diamond.webp":"sha256-Ye1bw8UTxrxJUCj/FB2e6gHcX9i1dkb+gGDz2XZqi54=","premium6112-emerald-bg.webp":"sha256-9+HUmEdfRt6W73/sW/EdIOSuz3dCB1U4fcmvn7qA5bM=","premium6112-emerald-still.webp":"sha256-Vj+WcnMTSx4f9YUpXVdG4nsUJkNf/CTOWGN/qBpzsss=","premium6112-emerald.webp":"sha256-sqo1LdPCSLhUq4CwAm+ZIHdFseI+hRvBJnibDWqN4G0=","premium6112-gold-bg.webp":"sha256-xb4ng4Xsc/S/KElOp7/snWp/nWITO0T6IwBRId4qW1o=","premium6112-gold-still.webp":"sha256-Bc8H/zpNBZ30wsDJ6aYKE6+0voXnoYgJKoi76dmMRo4=","premium6112-gold.webp":"sha256-ou8VQGUbHtxWhcntKaruQfw1WNtDGYaY3bjviQjaAlg=","premium6112-obsidian-bg.webp":"sha256-2LFiQf2syajY2IBQ3p2aGGO72MpErMihxdgvelpG5LU=","premium6112-obsidian-still.webp":"sha256-nwbIX6fM4UVWJqBQCexWiX7MQDQv+akdFOsQXfBh4sA=","premium6112-obsidian.webp":"sha256-PUMj77PN6R7QyTVoa3FjBE2IEiU+2d3rx1yEa1t7ShU=","premium6112-opal-bg.webp":"sha256-NQWz2R1iPdefR95y8GMmzkuu5M0ea0CdQUBztxUa/j4=","premium6112-opal-still.webp":"sha256-O+S7czC8SlJQDNB0t572OVOQXtbubl5rkPLZQ7DZbEs=","premium6112-opal.webp":"sha256-Rx73wWYk0atnBaC7n7pNktDzmsO/HqRNkdN6Dl+VFjE=","premium6112-ruby-bg.webp":"sha256-ZZ+Pkr1+RV5ahCMDyTI61DOZt1X5xTPyG5s396jU6Q4=","premium6112-ruby-still.webp":"sha256-2kvansy75mxTracG0qhZoNFNdamobd5hiixqAfJMEbw=","premium6112-ruby.webp":"sha256-z021ODIfDDcM+sGr7iQdvGzb7Hk8TeySoFL/TFoP//g=","premium6112-sapphire-bg.webp":"sha256-Bw5MmYY/ADXWq0uvX1v9XHhtNOfCJ2sIk2z8Yb6RDzs=","premium6112-sapphire-still.webp":"sha256-cgyWMk7XOav1dGKpId9HuuV0vZ3Pld7QhY8tBtqckJI=","premium6112-sapphire.webp":"sha256-I08chhDiQ7zRWRedjkJ7pqCbIquaK8y6EGcwotPMqFE=","font-ba344451eab25b21.woff2":"sha256-ujREUeqyWyF6FlNjsZggSKXlgwoNrzZXeXOVWgTKx5M=","font-2c8d792869818ecb.woff2":"sha256-LI15KGmBjsslOka8PGPHAT33qsL2kpHDyF5c3JQWCWA=","font-06b16db7a969135d.woff2":"sha256-BrFtt6lpE11I04xJGDvn+4jURS4qMBGVfHhRlB9OSHk=","font-54d9a78b7ff60b68.woff2":"sha256-VNmni3/2C2ia2fMBf/rIVHtdhxr+xzP2wcOuNld+5QQ=","font-ddb8c66035104e23.woff2":"sha256-3bjGYDUQTiM/wCRmkYOq03OLbaoW3u4uuxJBvQ+YrOE=","font-2a2d9c22c9863086.woff2":"sha256-Ki2cIsmGMIaiP1AT/t4UKFhTIYErJfJmJULDnQKWfF4=","font-8d230115e58faa2e.woff2":"sha256-jSMBFeWPqi7TA77lZ7kdGnkuDJWKARiZi1Nkiyq3wFc=","font-4a44e6b11ccc88bc.woff2":"sha256-SkTmsRzMiLxqHLKrsxPZneoIgkQX0F4OFx0G7ybuOBs=","font-7607354f1c7c3aff.woff2":"sha256-dgc1Txx8Ov+qg9XvvHCzVSjV9KnSl29VN8IaX/ycqpA=","font-8bfb02595f5ea5b0.woff2":"sha256-i/sCWV9epbCGl5MAggfCs82fi+u0dgxT92HCPF2AsRA=","font-bd73278ee0c50041.woff2":"sha256-vXMnjuDFAEG5G0wD0SKeNbUBY39GtkCefaLTp1hEbqU=","font-7989ccc7770f5aef.woff2":"sha256-eYnMx3cPWu/6Z+CIvNOylNQvri+LDso8PFG5U9H3Ncw=","font-2add7d60b1cd2ab8.woff2":"sha256-Kt19YLHNKrhMmWfiPV7AjrP8ljXEaFWxfVlATexrQQ4=","font-b5a37861949c4489.woff2":"sha256-taN4YZScRImJT/HnbTZXgZgw6RMWtA7/oWxaaSO8CSg=","font-b1bef1f03a77a36f.woff2":"sha256-sb7x8Dp3o2/CV8VSXjKh3WIbtvk1t0OkGdp+0LGNyPU=","font-2d603982caea60f1.woff2":"sha256-LWA5gsrqYPFbdBWByee9iNGnaA/FKXgTf5vGfC3sYeA=","font-691cd1d9b4c0cdf3.woff2":"sha256-aRzR2bTAzfMaHc8EJZyG+SyF5p9mIqureWTYHjaJBpE=","font-09472f217ad1ebb6.woff2":"sha256-CUcvIXrR67YadmnPUy+fL4BoXgdlLuhi/emnlmWu9Hk=","font-408f20ae9895ceef.woff2":"sha256-QI8grpiVzu+kYKOD12SXqRq8Rp49ALSfCA78f0sSxg4=","font-1afa0e5e08c2e1ac.woff2":"sha256-GvoOXgjC4aysLpusiR4vT0OektKWUo/G6HuEOi48ZSo=","font-8c2def024c1bf31a.woff2":"sha256-jC3vAkwb8xqs82JK48TXASabTsPcdlwEgwg58NNrLZ4=","font-2f7335119075b207.woff2":"sha256-L3M1EZB1sgefHYglMLvBhyhGFhK/kHQyA9c6dKSPTZs=","font-e0c764a8e9e1cce9.woff2":"sha256-4MdkqOnhzOkhY8VbrEsq1s1M+MaWziKJq1xBVl5lt+I=","font-42898ad49a6b23f3.woff2":"sha256-QomK1JprI/MrEJJD4d9Zbt+DEBXtaF9Cnk2vuxgdWZ0=","font-18be452724bfdc23.woff2":"sha256-GL5FJyS/3CNsB0ypSiSaf0GoZ1LH0EqyWM6e1WUfan4=","font-79bfdab9ba467e26.woff2":"sha256-eb/aubpGfibupBIubyVn4YjdigmoxzDVAfxIfEq5nG4=","font-4fbe8dd9c23b1fd6.woff2":"sha256-T76N2cI7H9YqmIu4ppuOaS2BD3c9nvbryiuidgx7Ee4=","font-8ca0880997847953.woff2":"sha256-jKCICZeEeVOhOWTWdptnEsV6otwviB9OboBXGXkdrtg=","font-4a259dde317e08aa.woff2":"sha256-SiWd3jF+CKpdN+braE4iKugzUWsqD8y6Nu5eNiJPFr4=","font-a3b66800e9aa36bd.woff2":"sha256-o7ZoAOmqNr2PPMWfKQJMngY6KsYH2VXdJ+FJwpyshBA=","badges632.webp":"sha256-mVncxYMFwdZlQbsmrsJbUozEPv6LFda2xbvVE/x8nN0=","gems624-crown.webp":"sha256-ZRS8JkvHZc1pLEDvmYkcOqcWM3XbpckYOAvqxg3hE6o=","gems624-gold.webp":"sha256-NaNbP73QuRZAGgfWIQN9i9pDqafBFdcTDWbfcP1f6Kw=","gems624-diamond.webp":"sha256-RsCSlFNDPt5vvr2WCk7i6cS3NAfLsHhrDIQXW5p/3Zg=","gems624-emerald.webp":"sha256-KFfOnuCXif8wO69gL0KU6JuN8kIkPRC8a/XUk6CmVhc=","gems624-sapphire.webp":"sha256-Fdd+388Ne5J4BuCoAJVA2P5Dvsd1Km6gtUsUArCrY6Q=","gems624-amethyst.webp":"sha256-5fbCEZ9uNdE9Xv/XcO54hXyzI5CE6OROvRLA6LhXDQA=","gems624-ruby.webp":"sha256-kw5s87+4+SbRfnlxpAGFyqeVELi3qNcpDd/zIBSmfik=","gems624-citrine.webp":"sha256-sToromomjc5l+EcF4YB6N+qfGmRWXAa4rm1MA2lKdeo=","gems624-obsidian.webp":"sha256-DKuyNTdC/G7oUfcuHRiN8pWaXJrJtmfiM25zle2emYc=","gems624-opal.webp":"sha256-TZ4JEKajMolZLzIqIRvIXxdy5M0TnjZbZFAVXcpDMEE=","dateRoll667.js":"sha256-DQEtPbteZKMIm12OTGwu7cMsDKZxp1clwUECba2wLh4=","dateRoll667.css":"sha256-Dohet+c4tiYXokGTgipOEoJCT0FIDVin7bwu62x+kcU=","modal616.js":"sha256-/PeglNgI0bB8UiPDwB8Wauure96tTeeCy3q0YwkJWGY=","system612.js":"sha256-zYm968+WOAI2OvbG9Q56AzDQyt8VWfDVuC0s8u4O/6w=","system612.css":"sha256-rOpbY8LOdbKrNB65Yg5OjfE2IBAmaK2kZT4Hx2eOuUU=","performance69.js":"sha256-LuX0Br7pnvo3Qw569ZOpWhMscup7b+14xAl44lFI7Jc=","pets695.js":"sha256-QqRbb6SOwvLuuJz8o1aAIUeD31cM2WZcq0J5U6MXXMw=","pets696-walk.webp":"sha256-3bgaEmrlY+O5fHQa35xfjQu/yqYQoYaKNM0Aa3AxF3M=","pets697-walk.webp":"sha256-3MNmE4HCE4cnbzrAQ8G8LZ8pAgcAtbrw4Hz5LIvzcWQ=","pets695-room.webp":"sha256-yWzznvgj/wTbKffWOjZhl2Ayu/FQZLMMMbWcafNsMNo=","pets703-garden.webp":"sha256-KUl7RhqGtRxAmSQUfHyWa7sf/ZmRtifjDpP6CZXxzJY=","pets703-dream.webp":"sha256-hDtvXvWkuVX5YKxTM26iMiYDQBhMgCH7nyxkHEr9KPM=","pets703-items.webp":"sha256-rqz+0gzMgdXwtp/me818FLpsNVQoJ1Gpfo0B8uEvHQg=","pets704-kitchen.webp":"sha256-MtOQrY35eHHYzuQWERsi81DywXDYffYj5VlNYBAl9hQ=","pets704-bath.webp":"sha256-YLqR0iZW6aK9rqKMrN9ARVUtmb7Jd8+t8PJpFNy/BCw=","pets704-play.webp":"sha256-LZk6OZMwuq8yIGtHKY7KjtNI7lejETX5hharbpfgCm8=","pets703-greet.mp3":"sha256-m+HRVIz5pzTtVuwHYjPraoEd4TN+91Sz40gLoFfCkJQ=","pets703-food.mp3":"sha256-o+iyHc9cRPgNL/DRq6aY3Xuq2Hwkv9rdFoyCq5cFWFA=","pets703-joy.mp3":"sha256-jjwa62PEiMICzvYbSU94lsbfr5vztzB/xcGJPmkl3Fs=","pets703-hygiene.mp3":"sha256-SQn5jQ8Em5fy2VHLvWpRi46n+DaLhxFPMKLSKU0ksN4=","pets703-energy.mp3":"sha256-nOAuF53RKc3oGjlbcpqjS9aT6vT39H8bZqXM1bWcFLo=","pets695-sit.webp":"sha256-uEsEC431fvWQE2/sSr/JtIXWUo0FtWkPky5AHF753ig=","pets695-walk1.webp":"sha256-mhEcfRqdgtjR3CJKBl1QQhTjYmx9m1fe53le2IDoi0Q=","pets695-walk2.webp":"sha256-NyLQ0HPdojPuREJ/tUcLcRsb+pL4NUZbJKHeuk7XRVM=","pets695-sleep.webp":"sha256-1JqhanZbRhcBiTjH/KMdAzJLFPs4ZpLpda2ln5dyVPg=","pets675.js":"sha256-tTpzykN1U/CwlyZ25Ztk2p//SgBjof4NRuMh3sFtG4o=","pets681.js":"sha256-iKHqUV7ZgS5pqFHX8wGXVhYdgw5dJ1+CXNbi2X4DnSI=","pets684.js":"sha256-Y0uf2eIMwwXjRffBa8EmTrlkubf/YqA5qzYwj+Be6Po=","pets678.js":"sha256-eV4Bx8qSXwu4xZLKw7gcA+yPuyLjGCPqIzMy3P9cSg4=","pets675.css":"sha256-pD8OZLS7wbW7a24Ots6d8TXq79X41JHaTo6RW7gXdu8=","pets675-atlas.webp":"sha256-68BUPs2Aj2NDOWGinElGHwbgI2i1jkxiY/zSuOFphRE=","pets686-actions.webp":"sha256-w4x1bPLcA7FlpvaxHYY1Ue14fBSHtTZumwz+2X1tD6c=","pets688-luna.webp":"sha256-lM4lpPyR1+AIRufSZXn8yBBrupqGQn1aZPsdFurCo4E=","pets688-avatar.webp":"sha256-zOdLEdKuI3sGWGSKGsXqHGI1eLpzJkGuU1g+1j8m/7I=","pets689-moon.webp":"sha256-2nkGSV6+qDxekHtC/EIMlFOvrJX3WYUhADl70CavPiM=","pets688-nav.webp":"sha256-LqUXPANwvOC0Ec7bZrvWWvuMPXXnqzvvLi+mTKK5FNM=","passport60.js":"sha256-VBj4kbBg78lM2n9b2ZVwne29Jak5gZIsJuIS3dKdCQ4=","passport60.css":"sha256-/RDlAfCLZ8HO/yTZsMZCheaw12JXiPasoqgBlSK6IbA=","mood51.js":"sha256-2xCLNGzqTzp+DARiZ6FBSSLS6ZSkFbmHQ7Ec+TAzFQw=","mood51.css":"sha256-a8S3zkjc9/3GpqFd1pamHIkW7n6oqVazVHpH80dQKvU=","delivery50.js":"sha256-swtqimrNMh2UYfEoFDgZj00VCmg8y672duytAaED0wQ=","delivery50.css":"sha256-NXjnyuVF1j3zZNSUBiFKzIRjPsiyNRaxUI/JATrx+Do=","./":"sha256-En1XYRx9SMz1jQPWND8WLrNctTAAVcYCga6Cea8oXJo=","index.html":"sha256-En1XYRx9SMz1jQPWND8WLrNctTAAVcYCga6Cea8oXJo=","intro13.js":"sha256-0sc9S9LxiqCcG9+FdW+itJL6SnAwvCCpUlSOmhbWxkQ=","setup20.js":"sha256-VZCICEMHhd+6vkVrjxOfaFEPAhIdILZxzyemK6Usqzk=","setup20.css":"sha256-ou9qS3RKBUlq007Ca9xu0GhUXXUB/YgSy5Hmqgj92wQ=","desk40.js":"sha256-2AJqf6y4apJUQBnWJmr1Hoyc6S4JCJ+LygVxyIl3qW4=","desk40.css":"sha256-Mc882Dl8Dk+ZDVXJLaXeA1LwAKO5vD4fHGQw9ShSvmE=","work.css":"sha256-N7pbIMaUTtYdO+sIAeCAQBojH0V9EgzVJm38MaQKe0w=","schedule131.js":"sha256-n6Y3Wx5I5yQ0sJHRXjOU8Nr+HBoY649tzFPmu81xw9U=","payroll.js":"sha256-+NtLC4AFDzSGR8iQwny+S8+EIS9D0/32plo+yY1W4Uk=","smart117.js":"sha256-rLLwVOnF9isDHEf3wzbOU1TM9QfOPxE/9Hpru8wKC5s=","lumi125.js":"sha256-VhiioK94vdAp/9cbDHS+J6kyXvqiu38WMY/MQ9vT8Zo=","scan126.js":"sha256-IgsR2Gj5tya0gnidNwtyyxNh4E/DCc83x1+O+Mmx7M8=","scan128.js":"sha256-Og3SrfodT4u1l+dyf/1ZaVP5dXbfzvLuT9Zq/olUmLc=","scan129.js":"sha256-2Zwu/j50B41Tx0sgvJELeBKCsIBL1mO2T1DebZCEBa0=","scan136.js":"sha256-1YvSwVMByoWs6tz+Sb5aYg+AxmF39QeBWFiO0+zMMuU=","scan137.js":"sha256-c2/ABkmPCD47N8acXqSuyUpNh+Lbnr2a4LpJZ4k8RIY=","scan138.js":"sha256-pq6YKiiuQJns2Q6A379A2gZbkqmQtdbfkWg7K4V1wHQ=","scan139.js":"sha256-dVfsUDlbvGucG57qMpKCUOKIrKjMrNafeld/tsOXHQU=","scan140.js":"sha256-mYroVo6IpQx6O9WmEVvM+yy8T5oH5xRQzme4hiequyo=","scan141.js":"sha256-4lzofY4XY/kpBPEnIQLk9JOXt8FLYqmHcq0hp11MvNk=","scan142.js":"sha256-zN9CTY3PnaAUoCecIOy2snr/XGrpnHerdjo3f6ncFlo=","scan143.js":"sha256-DgArYFTlHOjfi5aS/rsHOG5Oq99gp20HHon4W9U8dzU=","scan142-model.js":"sha256-+IuEAOd+nmwgvXb809popW5UKIYIhWS9wg8P9e7oxys=","scan143-model.js":"sha256-7U1i+XQRZoDaP3bOBO/9GQp1/fPnSYHJ+4Pz0eQ3Qq0=","scan141-model.js":"sha256-yuvqVYCmJ/y4oFr25aw0yvrFB98fitjQPrs9mjxkGyc=","scan137-model.js":"sha256-C5eL4u0EpmgNyTJcaXy6GBKGhrnL5KQIoUNEoZ5Q9jQ=","scan129-model.js":"sha256-ZkUrIa3UGRw0IhEPlhBwCaOoZdZBfva17Fa3CaMbf7w=","LICENSE-scan129.txt":"sha256-JQ+klv/quIQ+4cPfm7lzg/I7D1lKRLPKfOzseZPVPYc=","smart127.js":"sha256-YyCRrCmBY+Kk0ZHuWapQ50sWBqTIyu7dlwjcihHHBeA=","centre130.js":"sha256-hUoSnkNpaqzF69w0gACV3bWhqYEGgZBK8PifVmyZGgg=","finance132.js":"sha256-bxL0siRlkc4Cud3UMAxFB9FVTJaLPFrxxMAS6HE98rQ=","audit133.js":"sha256-fR3T5+j8TTDwBNhAK6gm7Hd40Qizht+BrbASHqXSYEI=","automation135.js":"sha256-fM/ZqMDGe7iWDmESlw+VLyFEp7KvkDsTHpFsxiIdnDs=","work.js":"sha256-Xj1OGnGLgQapz/gnblNLR/wkyl+qrWclHhb0yUqwKQA=","home21.css":"sha256-wlIxdz1xM1XwUyj0SIp1vDi7ewOzfyn8oP1ZLaLs5R8=","reminders19.js":"sha256-3j7IUpC0mapFlOxPrG42/iO64bqi4wrAXeQKngdFM8s=","reminders19.css":"sha256-p77lShA9qXWX5Hqt+S84u0whTxep6uIVbsTSN2Dn4w0=","driver.js":"sha256-7WDG2asFQCBAsV05vPRNtT7wSJqPpPLLYivBz5P2nEo=","driver.css":"sha256-azKJUeo6NY0BR9QLNoar7b6ba0lozZjLZBnxfhWxjCk=","fun14.js":"sha256-cwDAzCVoXe177SSfgX3+SA3pG8c2mPU1stkrqcSf26g=","fun14.css":"sha256-n7QQKpUMW94/HIICC2ifJjlxLafafrkHBFxOPrqjs+Q=","v3.js":"sha256-cjM2N1oOt9ZatVgYikeiXdxxW6vt6VwICB8qY29rFzk=","v3.css":"sha256-mvdyPRkFs4keWFzuBXtn0PpD0sn+ZNo32zM9+pAcn6o=","languages.js":"sha256-zCbCq9MmwkgVm5WRLQWZ91oMhMOR8o+Y/fSf7b//QhY=","l4107.js":"sha256-gOfTmgPF7YHoCEVdXNQufUhTFQNbm+xbfaFmCQNEL7g=","l4106.js":"sha256-RlL3Igp2eN0J87nt9KSPoq55y3Fkp0iil3Hmbq7bZ14=","l4105.js":"sha256-My7BqmdaE6RIfEI7HhtfeiCtS9txV4q6wH7e5rkofwo=","fx32.js":"sha256-mrADpiFMLc9jjw1QbPtGy9MOSjDz4BT6sHandsrFvVs=","gallery31.js":"sha256-oYIafJA1s15LYU2TDrr2EmrcD7TXSZ9Fe6FUilitrXA=","energy41.js":"sha256-4FZp83sH5T5+ml7tJl1QVnV3qBcQ+8bFWL1SsZ8Lvec=","energy41.css":"sha256-kW58U0R5eSPlq807IKUwlHtuHBsg6muGXF0CvjaaHbU=","studio33.js":"sha256-OiQnDNns1BQ0TCSTG5bZey5QDQq3LpET6pbALAnWGcc=","studio144.js":"sha256-pE8DPuTKrq+H8RnRpl+cMjWY94qGGa0xZU+X+mnVY14=","direct145.js":"sha256-b8S+VyiafHcY+55x/xISimVgbqiRS0Org+cprP9k+kg=","interface146.js":"sha256-GIVPWiYdP2iJ7eufgSAautu65LLTn4mhLAFBzSoaOgo=","interface146.css":"sha256-9oQR1kIhtaEBfkDNzGaPJ+m4gxqaPVl0fKMXBbZbzZY=","studio144.css":"sha256-YOZ5Mpucma8mjM148ALGd/LoCecbvoqqp446bWbq3gQ=","beta.js":"sha256-z/MGZxaTDmyWcMg+isN/natRlqGlnwIJgn7oMR1uumo=","beta.css":"sha256-SJQrQ9J6ROp+acXvmpYdBJVOMGMApO5Bqb9jelQGDNM=","art01.js":"sha256-oxCus+cxGJV/Oq2D0LdFWgU9zNKAWBmPSREbAPVydE0=","studio33.css":"sha256-Ab0MUFM5z8kg6ioIPkBULbO5Te/Tw/vuyTBQIlhBHX0=","fx32.css":"sha256-pbjZ4GDHcfKhc5wCFY/fZouMi+dZz3JWjFzwZ/P8oX8=","leave119.js":"sha256-Q9UGkmvSX/VjXmBSpHZGXU+391bGt/Oi+hQKSYc00PU=","leave120.js":"sha256-VUDJr2dXKlUXdrxN/oUfDCD8vYhVwHl//LHsd+9yWIg=","leave121.js":"sha256-YepBU8hU4Bz1/toN196ydtUmcow/QMknVtlULEkepdE=","leave122.js":"sha256-GEJywF1i+n4KySdGKke5A7INm6qSFkWHaT2hmB2iZdc=","engine123.js":"sha256-dE708+S0b5uvazralF9HltYFjrm3opi6za+ZK1m3woY=","engine124.js":"sha256-nx8bzycMjDPv8Ic9hTOrnzEkPCXsIIY3W1IyJc67j7Q=","app.js":"sha256-EAP82yrTqnNgnHKYLPT0Amhe8DfVls69SQU0xbrt1K4=","extras.js":"sha256-wWqZ4u2YAEomHY/kbqpNtyks9timUx6/t+EvuIqQEFw=","config.js":"sha256-iYjbNem5CV+egVfP6kr1Z+LvUinWyqbxrtsYM8JHM4I=","cloud.js":"sha256-i1oTssDGq1nuuo5XBG5Zqu7GGbpZ9D4sNhm3mShjyik=","sdk.js":"sha256-4qzwQPw4Hjf809kIy2pmLBGM1EF/cKYhLQunz3ebluY=","style.css":"sha256-kJt4w5SbLeEsw6XzY7VLndxbYAn3aH28+vBQudf1BKs=","layout.css":"sha256-w4cdGVVHiejfCoFGDkBJgDeaON2EpdH7J2NPWnh/lLQ=","stats.js":"sha256-rh7Mvg9yv79wElCF82hNVAfPW0wffRn2ZhMtRS9wRxI=","privacy.js":"sha256-Dmw5vi5sySXocZFmvKPC6UasPMFbjGDP/tqQCJVsvEQ=","storage186.js":"sha256-/oAOp978pAy0ywAkw9BIDnviP7dxFU32dr+VzjDCn9A=","secure181.js":"sha256-Jifa3ZNElOHaeQWqmxrCaIXZ63U5ojF0WURysYT3sOM=","e2ee182.js":"sha256-UZlydUXRngkkgucsF2JaDWkWN2xZa5fRQpSPdk045Qk=","verify31.js":"sha256-ukKG7S4IV1QJuBw/+P96pmdcmSVPGmazxSKMHZD2KIQ=","lock31.js":"sha256-/WEg4ZmUZYNK5c9//4KVhgq+B0uwo1Kwr1hpJnfCUj0=","push31.js":"sha256-AKbLMDOnJia4aHOPVNQjan1G9INYOG4970RLgx65ae4=","releases.js":"sha256-cf8FjQi9MOGvXSDypyvAdihtSD68YC6vD/ERuCcEJKQ=","news.js":"sha256-kutikfCxXMHVKozU8ryNPvTEBdkuXKtcu+HYbq6C0Gg=","manifest.webmanifest":"sha256-ATEWebWBuNifnVh7KgElZrlihIxF19BHinOYzY3fJjA=","fajranto-180.png":"sha256-EvyoGiy7vFT8c8rw9KUKlW1+KbrpAINd24glWNGPokw=","fajranto-192.png":"sha256-TkjWywrLHbGHe7qocCG/71qFee+io7OVbYOOsuY7OPY=","fajranto-512.png":"sha256-W8sZNYvEO6ZHa88Kf//FoO3N+tYxhffyxbccPUB/Q3E=","sheet2.webp":"sha256-KH7ENoGrxJv7STKqOped8WQ6nPvs++6Dcotirjfgl/U=","scene10.webp":"sha256-MK/9fizBBM4rpUG/Xh8ePwiBtBoeGzY+3HQAHit5TIw=","scene11.webp":"sha256-hJCSYkaEk0zMMZA7VXio54TPuAmUitYs81ooKGIU3bU=","scene12.webp":"sha256-cT+gfaWDyhNjfPc8kyJGgjh1VRCKsA1LhtlA5BhkMB0=","scene13.webp":"sha256-4oYdRRYD6XqsqAgYx3wIGn2vnQUkPbjAxFFU5cD00C8=","scene15.webp":"sha256-Ks551mCSY0ippIid9rf7aG6+l6q8nVzNVugupd8PsH0=","scene16.webp":"sha256-/3Ch/qMGxzoIgvvClWzG1Faa97WNChxYYCwENf8PfsI=","secure196.js":"sha256-mWp8ETTHozg5wwKCYacD1gb24ZbOhdc2ZqspRCsWvvM=","temporary8.js":"sha256-uwzoqd+y+vrsw6rJWBoZtMGZi/RY1BVqrEfUbKlv46M=","temporary8.css":"sha256-V3oEYFzPLulNYB3IuWOxscWw19dNDQT/wcg+KWP07+4=","pairview8.css":"sha256-CsFfDz3y8uKfRDoQOD+fBMbKAO9kbcwOKo2YqyFophU=","access8.css":"sha256-qwl8MavaU3vbxGKACoZV/S3JyLhDHhwCb17S0FbXdaM=","devices8.css":"sha256-3X2P5Eb+ca6SNF3GoLG3+2PJPVaEyvM2/uI6oSGyxYw=","pairview8.js":"sha256-uYK+2LaHklds3Btw00imURQbQN/ZDQTtJ9GTJGRiygk=","access8.js":"sha256-a0i3CmUpPT8g+i4oaTHhR1srkGilPL3qrLubCqMOFbM=","devices8.js":"sha256-+SP162bewFIRMrWaHfljZ2Ev8tduZKcY4CN2OTpomUQ=","emergency9.css":"sha256-ujn+H5GUa53e1E4O0mZB+YMo0AfhkFhAShsWt++3zEE=","privacy9.css":"sha256-UTfDzaGF2JAHvYHm7WYVnTdFVZ/8pV1Eps6CmnhFY6k=","scanner9.css":"sha256-mjbP5LlnUCBelAkJyukI8RsNneEUd3uY2loY0Ri0QYY=","entry9.css":"sha256-lZ8yUuuQS+CIuYh0JkXWYACgYyMEYIwewIY9mbqQWMk=","entry9.js":"sha256-KEGmxZMEMRsA+0Imfj2gSsYH1rqS9dhfGKieQdr21GE=","emergency9.js":"sha256-hdzvVTf4LfNAXwnIZTKU2qpc/cqlFor6+N+uc+dXnzU=","privacy9.js":"sha256-zk3Pl+ZJCvY0ZESIBkdqkkbquQwWQYPSKyVJrBDaPug=","jsQR9.js":"sha256-vEDIoVGWI2sjFNsIVvcsoLSZgM1UE7jIUqc0n1/uCFk=","scanner9.js":"sha256-0PJI+Wla3SsRXva6e6ftSVRHAFEM48FO2hNvPDxTsmw=","backup10.css":"sha256-+1mN9uiijBnVCt0EeB8QXzN68EDaRG6bfo23rtgh1gE=","logout10.css":"sha256-aRY/xor2CiYBjwolJh6Pnc94NGPzN9adBjZniy4yNDQ=","logout10.js":"sha256-FLjjeSqExX072sJM+906FiCMxYXv1Q7DeurJETqfftM=","backup10.js":"sha256-RVUdr1/1jBr6hVnCAxHHi4fh7sOkA7Y6UI6D4KvHw7Q=","menu-arcade/Fraunces_700Bold_Italic.woff":"sha256-V3LHGKJLjTjld/l5NiguV1j3hjqzdLQFoTADwn9ese4=","menu-arcade/HQ.webp":"sha256-2fnOYwztEYGs5eA8KCtsrwP5VdMO0SpJU08XlbHBliM=","menu-arcade/SA.webp":"sha256-3WUvTjtr6e0g1dNG/zqM3DkHzJNhf7mGhNN36f2/RIA=","menu-arcade/back.webp":"sha256-PeBzjXGyPf1a+1i7SNyN7jhc2oB0Y2s3ihSdevOzO3s=","menu-arcade/drag.webp":"sha256-M/thuC2KCpT2fW9fkg8/yK6OOyRjN00QeRckp+SgVdQ=","menu-arcade/pets.webp":"sha256-t4OYwY2MZjycnP53EUAvpWHIgRwxiphqRmuex2tUW0k=","menu-arcade/realm-aurora.webp":"sha256-QM79fd7OGqdYzmj4NZ8tvRXP+RfWRjCHmB0nbn2QDwM=","menu-arcade/realm-diamond.webp":"sha256-TB94/rf6JrC7kArj1OnHaWWR2D51wrpwJOeQIP3GEOU=","menu-arcade/realm-inferno.webp":"sha256-fqb5BZ7u0wZJr12+khHs3Ann2MkhyAxhD4VfNUGob3U=","menu-arcade/realm-ocean.webp":"sha256-Qg3GSaLbKRuI+NRgw7BBBPkWtyozji3t5LVk1uEm6tw=","menu-arcade/realm-royal.webp":"sha256-nh6+aR+hph8IZ7d5wMoEJENyq5fbXIiILevgec4WHBs=","menu-arcade/realm-sakura.webp":"sha256-RpOaqn7bmYGEDr4ELakwMrKV8p2MNMJw/1kKJAaSyAw=","menu-arcade/realm-sunset.webp":"sha256-kVUp0SjozGCeJIVbIAx1czGAubV1aa4sPHAOLjisq5s=","menu-arcade/wide.webp":"sha256-eFGhbo03blqFhVuh3uAkIu/txiD/PSTEopelKJnMJ5s=","sunset/index.html":"sha256-21wam6k2/TutAH7f+BMj1VJYow7IYmuZQV7vpWTkNoc="};
function request184(url,key,policy){
 return new Request(url,{cache:policy,redirect:'error',integrity:integrity184[key]||''})
}
async function verified07(response,key){
 if(!integrity184[key]||response?.status!==200||response.redirected)return false;
 const bytes=await response.clone().arrayBuffer();
 const digest=await crypto.subtle.digest('SHA-256',bytes);
 return 'sha256-'+btoa(String.fromCharCode(...new Uint8Array(digest)))===integrity184[key]
}
// Use canonical application URLs. OAuth, notification and build queries are never cache keys.
const addresses283=new Map(core41.map(k=>[new URL(k,root).href,k]));
const critical283=new Set(['./','index.html','config.js','app.js','storage186.js','secure181.js','secure196.js','temporary8.js','cloud.js','sdk.js','languages.js','work.js','payroll.js','news.js','releases.js','push31.js','system612.js','manifest.webmanifest']);
function type283(response,key){
 if(!response||response.status!==200||response.redirected)return false;
 const mime=(response.headers.get('content-type')||'').split(';')[0].trim();
 if(key==='./'||key==='index.html')return /^text\/html$/i.test(mime);
 if(key.endsWith('.js'))return /^(application|text)\/(?:x-)?(?:java|ecma)script$/i.test(mime);
 if(key.endsWith('.css'))return /^text\/css$/i.test(mime);
 return true
}
async function trusted283(response,key){
 try{return type283(response,key)&&await verified07(response,key)}catch{return false}
}
async function asset245(key){
 if(!integrity184[key])throw Error('Missing integrity');
 const url=new URL(key,root),address=new URL(url);
 address.searchParams.set('build',release52);
 for(const candidate of [address,url]){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),15000);
  try{
   const r=await fetch(request184(candidate,key,'no-store'),{signal:ctrl.signal});
   if(await trusted283(r,key))return r;
  }catch{ /* Try the plain URL with identical integrity. */ }
  finally{clearTimeout(timer)}
 }
 throw Error('Missing '+key)
}
const inFlight283=new Map();
async function restore283(c,key,online=true){
 // Both entry documents have the same digest in a static release. One can repair the other offline.
 const url=new URL(key,root).href;
 const twin=key==='./'?'index.html':key==='index.html'?'./':null;
 if(c&&twin&&integrity184[twin]===integrity184[key]){
  try{
   const r=await c.match(new URL(twin,root).href);
   if(await trusted283(r,key)){
    try{await c.put(url,r.clone())}catch{}
    return r
   }
  }catch{}
 }
 if(!online)throw Error('Offline');
 if(!inFlight283.has(key)){
  const fetchAndStore=async()=>{
   const r=await asset245(key);
   if(c)try{await c.put(url,r.clone())}catch{ /* Still usable online. */ }
   return r
  };
  inFlight283.set(key,fetchAndStore().finally(()=>inFlight283.delete(key)))
 }
 return (await inFlight283.get(key)).clone()
}
function offlinePage283(){
 const lang=(self.navigator?.language||'pl').slice(0,2);
 const [title,info,retry]=lang==='uk'?['Потрібне з’єднання','Не вдалося завантажити всі файли. З’єднайтеся з мережею та повторіть спробу. Не очищайте дані браузера.','Повторити']:lang==='en'?['Connection needed','Some files could not be loaded. Reconnect and try again. Keep your browser data.','Try again']:['Potrzebne połączenie','Nie udało się wczytać wszystkich plików. Połącz się z internetem i spróbuj ponownie. Nie usuwaj danych przeglądarki.','Spróbuj ponownie'];
 return new Response(`<!doctype html><html lang="${lang==='en'||lang==='uk'?lang:'pl'}"><meta name="viewport" content="width=device-width, initial-scale=1"><meta charset="utf-8"><title>Fajranto</title><style>body{background:#1d1025;color:#fffbff;font:17px/1.5 system-ui;margin:14vh auto;padding:24px;max-width:28em}b{color:#ffbc83}h1{font-size:1.55em}a{display:inline-block;background:#ffb27b;color:#271126;font-weight:650;padding:13px 20px;border-radius:20px;text-decoration:none}</style><b>Fajranto</b><h1>${title}</h1><p>${info}</p><a href="">${retry}</a></html>`,{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})
}
// Do not strand an offline navigation on the splash screen when a boot script
// is gone. Static preview, session data and optional game assets are not probed.
async function launch283(key){
 let c,absent;
 try{
  c=await caches.open(cache);
  const scripts=core41.filter(k=>k.endsWith('.js')&&critical283.has(k));
  absent=await missing245(c,false,scripts)
 }catch{
  return self.navigator?.onLine===false?offlinePage283():coreResponse283(key)
 }
 if(absent.length){
  if(self.navigator?.onLine===false)return offlinePage283();
  try{
   for(let i=0;i<absent.length;i+=4)await Promise.all(absent.slice(i,i+4).map(k=>restore283(c,k)))
  }catch{return offlinePage283()}
 }
 return coreResponse283(key)
}
async function coreResponse283(key){
 let c;
 try{
  c=await caches.open(cache);
  const saved=await c.match(new URL(key,root).href);
  if(type283(saved,key)&&(!/\.(?:js|css)$/.test(key)&&!critical283.has(key)||await trusted283(saved,key)))return saved
 }catch{}
 try{return await restore283(c,key)}
 catch{return key==='./'||key==='index.html'?offlinePage283():Response.error()}
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const keys=await caches.keys(),previous=keys.filter(k=>releaseCache07(k)&&k!==cache).at(-1);
 const old=previous?await caches.open(previous):null,c=await caches.open(cache);
 // Copy only byte-for-byte matches. A changed or damaged asset must pass SRI
 // on fetch. The independent game is never part of the work app install.
 async function install203(key){
  const url=new URL(key,root);
  if(old&&key!=='config.js'){
   try{
    const saved=await old.match(url.href);
    if(await trusted283(saved,key)){await c.put(url.href,saved);return}
   }catch{ /* Unreadable old entry. Use a fresh verified copy. */ }
  }
  const r=await asset245(key);
  await c.put(url.href,r)
 }
 let next203=0,failed;
 async function batch203(){
  while(!failed&&next203<core41.length){
   try{await install203(core41[next203++])}catch(err){failed=err}
  }
 }
 try{
  // Bound simultaneous media reads on mobile and finish all in-flight
  // writers before discarding a failed install.
  await Promise.all(Array.from({length:8},batch203));
  if(failed)throw failed;
  const info=await (await c.match('releases.js')).text();if(info.match(/version:'([^']+)'/)?.[1]!==release52)throw Error('Release mismatch');
  if(old)for(const url of gallery41){
   try{
    const saved=await old.match(url);
    if(saved?.status===200&&!saved.redirected&&/^image\//i.test(saved.headers.get('content-type')||''))await c.put(url,saved)
   }catch{break} // Optional art must not stop a complete work app update.
  }
  // Check that all writes survived quota pressure before switching workers.
  if((await missing245(c)).length)throw Error('Incomplete offline files');
  await self.skipWaiting()
 }catch(err){
  if(!keys.includes(cache))await caches.delete(cache).catch(()=>{});
  throw err
 }
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // Failure to remove stale files must not prevent controlling current tabs.
 await self.clients.claim();
 try{
  for(const win of await self.clients.matchAll({type:'window'})){
   try{if(workWindow07(win.url))win.postMessage({active64:release52})}catch{}
  }
 }catch{}
 try{
  for(const k of await caches.keys())if(k!==cache&&releaseCache07(k))try{await caches.delete(k)}catch{}
 }catch{}
})()));
// iOS media playback can request a byte range even for a short cached MP3.
async function petAudioRange703(request,c){
 const saved=await c.match(request,{ignoreSearch:true});if(!saved)return fetch(request);
 const bytes=await saved.arrayBuffer(),size=bytes.byteLength,match=/^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range')||'');
 const invalid=()=>new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 if(!match||(!match[1]&&!match[2])||!size)return invalid();
 let start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2])),end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1;
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=size||end<start)return invalid();
 return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+size,'Accept-Ranges':'bytes'}});
}
// Sunset is fetched only on demand. Only the public, validated static document
// survives a work app update. Account saves and URLs with queries never enter here.
const sunsetHTML07=r=>r?.status===200&&!r.redirected&&/^text\/html(?:\s*;|$)/i.test(r.headers.get('content-type')||'');
async function openSunset07(e){
 const url=new URL(sunsetKey07,root).href,temporary=await temporaryRequest07(e);
 let c;
 if(!temporary)try{
  c=await caches.open(sunsetCache07);
  const saved=await c.match(url);
  if(sunsetHTML07(saved)&&await verified07(saved,sunsetKey07))return saved;
  // A private preview might have the same build. Never adopt its document
  // unless it matches this release. Do not write to or delete preview caches.
  for(const name of (await caches.keys()).filter(previewCache07).reverse()){
   const previous=await (await caches.open(name)).match(url);
   if(sunsetHTML07(previous)&&await verified07(previous,sunsetKey07)){
    await c.put(url,previous.clone()).catch(()=>{});return previous
   }
  }
 }catch{ /* If storage is unavailable, the online game can still run. */ }
 try{
  if(!integrity184[sunsetKey07])throw Error('Missing game integrity');
  const r=await fetch(request184(url,sunsetKey07,'no-store'));
  if(!sunsetHTML07(r))throw Error('Invalid Sunset document');
  if(c)await c.put(url,r.clone()).catch(()=>{});
  return r
 }catch{
  return new Response(`<!doctype html><html lang="pl" data-sunset-unavailable><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Lumora Solitaire</title>
   <style>body{background:#121f38;color:white;font:18px/1.5 system-ui;margin:12vh auto;padding:24px;max-width:28em}a{display:inline-block;color:#b9e3ff;padding:12px 20px 12px 0}</style>
   <h1>Lumora Solitaire</h1><p>Nie udało się wczytać gry. Sprawdź połączenie z internetem i spróbuj ponownie.</p>
   <a href="./index.html${temporary?'?session=temporary':''}">Spróbuj ponownie</a></html>`,
   {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})
 }
}
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(root+'sunset/')){
  const path=e.request.url.split(/[?#]/,1)[0];
  if(path===root+'sunset/'||path===root+sunsetKey07)e.respondWith(openSunset07(e));
  return
 }
 if(e.request.method==='GET'&&e.request.url.startsWith(root)&&/^pets703-(greet|food|joy|hygiene|energy)\.mp3$/.test(e.request.url.slice(root.length))&&e.request.headers.get('range')){e.respondWith(caches.open(cache).then(c=>petAudioRange703(e.request,c)));return}
 if(e.request.url.startsWith(root+'racing/')||e.request.url.startsWith(root+'sw.js?check66='))return;
 if(e.request.method==='GET'&&e.request.url.startsWith(root)){
  const key=addresses283.get(e.request.url.split(/[?#]/,1)[0]);
  if(key){
   const launch=e.request.mode==='navigate'&&(key==='./'||key==='index.html');
   e.respondWith(launch?launch283(key):coreResponse283(key));return
  }
 }
 if(e.request.method==='GET'&&e.request.url.startsWith(root)&&scanAssets126.includes(e.request.url.slice(root.length))){e.respondWith((async()=>{const c=await caches.open(cache),hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok&&!r.redirected)await c.put(e.request,r.clone()).catch(()=>{});return r})());return}
 if(e.request.method==='GET'&&(gallery41.includes(e.request.url.slice(root.length))||optional639.includes(e.request.url.slice(root.length)))&&e.request.url.startsWith(root)){
 e.respondWith((async()=>{
 const c=await caches.open(cache),hit=await c.match(e.request);
 if(hit)return hit;
 try{const r=await fetch(e.request);
 const type=r.headers.get('content-type')||'';
 if(r.ok&&!r.redirected&&(type.startsWith('image/')||optional639.includes(e.request.url.slice(root.length))&&/javascript|ecmascript/.test(type)))await c.put(e.request,r.clone()).catch(()=>{});
 return r}catch{return Response.error()}
 })());return
 }
 // Other requests, including account traffic, stay outside the app cache.
});

const langURL312=new URL('.fajranto-language',root).href;
async function readLang312(){
 try{
  const lang=await (await (await caches.open(root+'preferences')).match(langURL312))?.text();
  if(['pl','en','uk'].includes(lang))return lang
 }catch{}
 return 'pl'
}
const alerts312=[["Powiadomienia działają!", "Notifications are working!", "Сповіщення працюють!"], ["Już po pracy? Pamiętaj o wpisaniu godzin.", "Finished work? Remember to log your hours.", "Роботу завершено? Не забудьте записати години."], ["Zobacz, jak minął tydzień pracy.", "Check your work week.", "Перегляньте підсумки робочого тижня."], ["Sprawdź podsumowanie miesiąca.", "See your monthly summary.", "Перегляньте підсумки місяця."], ["Miesięczny cel finansowy osiągnięty!", "Monthly pay goal reached!", "Місячної фінансової цілі досягнуто!"], ["Miesięczny cel godzinowy osiągnięty!", "Monthly hours goal reached!", "Місячної цілі в годинах досягнуто!"], ["Jutro planowany dzień wypłaty.", "Payday is tomorrow.", "Завтра запланована виплата."], ["Sprawdź nowości w Fajranto.", "See what’s new in Fajranto.", "Перегляньте новини Fajranto."], ["Otwórz aplikację.", "Open the app.", "Відкрийте застосунок."]];
alerts312.push(
 ['Wpisz początkowy stan licznika.','Enter your starting mileage.','Внесіть початковий пробіг.'],
 ['Uzupełnij końcowy przebieg i sprawdź zlecenia.','Log the final mileage and check your jobs.','Внесіть кінцевий пробіг і перевірте замовлення.'],
 ['Masz zlecenia bez końcowego przebiegu.','You have jobs without a final mileage reading.','Є замовлення без кінцевого пробігу.']);
function driverTarget283(t){
 if(typeof t?.id!=='string'||!/^v[0-9]{1,32}$/.test(t.id)||typeof t.day!=='string'||!/^(?:19|20)\d{2}-\d{2}-\d{2}$/.test(t.day))return null;
 const date=new Date(t.day+'T00:00:00Z');
 return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===t.day?{id:t.id,day:t.day}:null
}
async function notify312(events,target){
 const lang=await readLang312(),i=lang==='uk'?2:lang==='en'?1:0;
 const names=['test','daily','weekly','monthly','pay','hours','payday','release','open','drvStart','drvEnd','drvMissing'];
 // A stable order groups duplicate deliveries even if the server rearranges topics.
 events=names.filter(k=>events.includes(k));
 const driver=events.some(k=>k.startsWith('drv'));
 target=driver||events.includes('open')?driverTarget283(target):null;
 if(!events.length)events=['open'];
 const body=events.map(k=>alerts312[names.indexOf(k)][i]).join(' ');
 const title=events.length>1?['Powiadomienia','Notifications','Сповіщення'][i]:driver||target?['Tryb kierowcy','Driver mode','Режим водія'][i]:events[0]==='open'?'Fajranto':(events.includes('daily')?['Czas pracy','Working hours','Робочий час']:events.includes('test')?['Test','Test','Тест']:events.includes('release')?['Aktualizacja','Update','Оновлення']:['Przypomnienie','Reminder','Нагадування'])[i];
 return self.registration.showNotification(title,{lang,body,data:target,icon:new URL('fajranto-192.png',root).href,tag:'fajranto-'+events.join('-')})
}
self.addEventListener('push',e=>{
 let events=[],target;
 try{const data=e.data.json();if(Array.isArray(data.events))events=data.events;target=data.target}catch{}
 if(target&&typeof target.pets678==='string'&&/^[a-f0-9]{32}$/.test(target.pets678)&&['food','energy','joy','hygiene'].includes(target.need)){
  e.waitUntil((async()=>{
   const lang=await readLang312(),i=lang==='uk'?2:lang==='en'?1:0;
   const body={
    food:['Twój pupil jest głodny.','Your pet is hungry.','Твій улюбленець голодний.'],
    energy:['Czas na odpoczynek pupila.','Your pet needs rest.','Твоєму улюбленцю потрібен відпочинок.'],
    joy:['Twój pupil chce się pobawić.','Your pet wants to play.','Твій улюбленець хоче пограти.'],
    hygiene:['Czas na kąpiel pupila.','Your pet needs a bath.','Час купати улюбленця.']
   }[target.need][i];
   await self.registration.showNotification('Fajranto Pets',{lang,body,icon:new URL('fajranto-192.png',root).href,tag:'fajranto-pets-'+target.pets678,data:{pets678:target.pets678}})
  })());return
 }
 e.waitUntil(notify312(events,target))
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil((async()=>{
  const t=e.notification.data,url=new URL(root);
  let message=null;
  if(typeof t?.pets678==='string'&&/^[a-f0-9]{32}$/.test(t.pets678)){
   url.searchParams.set('petsNotice',t.pets678);message={type:'pets678',token:t.pets678}
  }else if(driverTarget283(t)){
   url.searchParams.set('driverDay',t.day);url.searchParams.set('vehicle',t.id);
   message={type:'driver19',day:t.day,id:t.id}
  }
  let windows=[];
  try{windows=await self.clients.matchAll({type:'window',includeUncontrolled:true})}catch{}
  const rank=w=>w.focused?2:w.visibilityState==='visible'?1:0;
  const eligible=w=>workWindow07(w.url)&&(!w.frameType||w.frameType==='top-level')&&[root,root+'index.html'].includes(w.url.split(/[?#]/,1)[0]);
  for(const win of windows.filter(eligible).sort((a,b)=>rank(b)-rank(a))){
   try{
    await win.focus();
    if(message)win.postMessage(message);
    return
   }catch{ /* The selected window may have disappeared while the user tapped. */ }
  }
  // The URL is built exclusively from the app scope and validated local identifiers.
  try{await self.clients.openWindow(url.href)}catch{ /* The system may deny opening a window. */ }
 })())
});

// Only repair the active build. Never delete existing files or touch account data.
// Standard checks validate every key and the critical launch files. A full
// check also reads every optional-to-render core asset before an explicit upgrade.
const checks283=new Map();
async function missing245(c,full=false,selection=core41){
 const keys=new Set((await c.keys()).map(r=>r.url)),missing=[];
 let next=0;
 async function check(){
  while(next<selection.length){
   const key=selection[next++],url=new URL(key,root).href;
   if(!keys.has(url)){missing.push(key);continue}
   if(full||critical283.has(key)){
    try{if(await trusted283(await c.match(url),key))continue}catch{}
    missing.push(key)
   }
  }
 }
 await Promise.all(Array.from({length:Math.min(4,selection.length)},check));
 return missing
}
async function inspect283(full,progress){
 const c=await caches.open(cache),missing=await missing245(c,full);
 if(!missing.length)return true;
 const online=self.navigator?.onLine!==false;
 if(online)progress();
 let next=0;
 async function worker(){
  while(next<missing.length){
   const key=missing[next++];
   try{await restore283(c,key,online)}catch{}
  }
 }
 await Promise.all(Array.from({length:Math.min(4,missing.length)},worker));
 // A successful network response is not proof of a durable write.
 return !(await missing245(c,true,missing)).length&&!(await missing245(c)).length
}
self.addEventListener('message',e=>{
 if(!['offline240','verify283'].includes(e.data)||!e.ports?.[0])return;
 const send=v=>{try{e.ports[0].postMessage(v)}catch{}};
 if(!workWindow07(e.source?.url)){send(false);return}
 const full=e.data==='verify283';
 let job=checks283.get(full);
 if(!job){
  job={listeners:new Set(),repairing:false};checks283.set(full,job);
  job.task=inspect283(full,()=>{
   job.repairing=true;
   for(const f of job.listeners)f('repairing245')
  }).catch(()=>false).finally(()=>checks283.delete(full))
 }
 job.listeners.add(send);if(job.repairing)send('repairing245');
 e.waitUntil(job.task.then(send))
});
const release52=cache.slice(root.length+1).replace('-beta',' Beta').replace('-recovery',' Recovery');
self.addEventListener('message',e=>{
 if(e.data?.activate279!==release52||!workWindow07(e.source?.url))return;
 // Only a completed installation can be retried. Never promote a partial shell.
 if(self.registration.waiting?.state==='installed')e.waitUntil(self.skipWaiting())
});
self.addEventListener('message',e=>{
 if(e.data==='version52'&&e.ports[0])e.ports[0].postMessage(release52)
});
self.addEventListener('message',e=>{
 if(e.data?.repair60!==release52||!e.ports[0]||!workWindow07(e.source?.url))return;
 e.waitUntil((async()=>{
 try{
 const get=u=>request184(new URL(u,root),u,'reload');
 const info=await fetch(get('releases.js'));
 if((await info.text()).match(/version:'([^']+)'/)?.[1]!==release52)throw Error();
 const c=await caches.open(cache);await c.addAll(core41.map(get));
 if((await missing245(c,true)).length)throw Error('Repair incomplete');
 // Keep independently cached games, gallery and OCR files available offline.
 e.ports[0].postMessage(true)
 }catch{e.ports[0].postMessage(false)}
 })())
});
