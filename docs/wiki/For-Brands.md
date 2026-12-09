# I make products or editions

**🇬🇧 English** · [🇷🇺 Русский](For-Brands-ru.md) · [Home](Home.md)

You make shirts, designer objects or a limited sneaker release. What happens to product information if your online shop changes or closes in ten years?

ODP lets you register product descriptions independently of the shop and lets buyers read them without an account.

## Choose a suitable approach

An individual item can have its own passport. For a production run, v0.7 provides an edition passport: one record describes the run and individual units have their own indexes and keys.

## Example: 500 pairs of sneakers

1. **Before production.** Describe the run, materials and features. Prepare the data and decide what will be public. If using concealed unit codes, prepare them securely before registration.
2. **Registration.** Create a brand profile and register the edition passport. Opening the edition with a fixed unit count requires separate confirmation.
3. **Marking.** Check the record and opened edition, then confirm print readiness in a separate operation. This closes revocation. After confirmation, save the final labels. QR and readable numbers help buyers locate the record. Handle concealed codes securely during storage and printing.
4. **Sale.** Buyers can read information without a wallet. Where activation is supported, they can use the concealed unit code after receiving the product.
5. **Later.** When changing shops, update material locations without changing registered fingerprints.

## Cost and limits

One edition passport avoids issuing a separate passport for every unit. Registration, edition opening and activation are network writes; costs depend on network fees. Consider label production and storage separately.

Markings and concealed codes can make copying harder but do not guarantee authenticity. Activation data is public and can reveal usage over time.

Before a real run, assess client readiness, complete a test scenario and ensure secrets are protected.

## What next?

- [Editions and activation](Editions.md)
- [Prepare and issue a passport](Issue-a-Passport.md)
- [Physical protection and NFC](NFC-Seals.md)

---

Guide to ODP v0.7. The project is in development; not every described capability is available in every application. [Exact protocol rules](https://github.com/object-digital-passport/specifications/blob/664455e981ccbbb62859ea5f78495fee316e32b5/SPEC.md#20-edition-keys-and-activation).
